import express from "express";
import multer from "multer";
import { extractTextFromImage } from "../services/ocr.service.js";
import { extractEntities } from "../services/entity.service.js";
import { normalize } from "../services/normalize.service.js";
import { validate } from "../services/guardrail.service.js";
import { normalizeDepartment } from "../services/department.service.js";


const router = express.Router();
const upload = multer({ dest: "uploads/" });

router.post("/", upload.single("file"), async (req, res) => {
  try {
    let rawText = "";
    let ocrConfidence = 1.0;

    // STEP 1: OCR / Text
    if (req.file) {
      const ocrResult = await extractTextFromImage(req.file.path);
      rawText = ocrResult.raw_text;
      ocrConfidence = ocrResult.confidence;
    } else if (req.body.text) {
      rawText = req.body.text;
    } else {
      return res.status(400).json({
        status: "needs_clarification",
        message: "No text or image provided"
      });
    }

    // STEP 2: Entity Extraction (Gemini)
    const entityResult = await extractEntities(rawText);

    // STEP 3: Normalization
    const normalized = normalize(
      entityResult.entities.date_phrase,
      entityResult.entities.time_phrase
    );

    const normalizationConfidence = normalized ? 1.0 : 0.0;

    // STEP 4: Guardrails
    const error = validate(entityResult.entities, normalized);
    if (error) {
      return res.json({
        status: "needs_clarification",
        message: error,
        confidence: Number(
          (ocrConfidence * 0.3 + entityResult.entities_confidence * 0.4).toFixed(2)
        )
      });
    }

    // STEP 5: Overall Confidence
    const finalConfidence =
      ocrConfidence * 0.3 +
      entityResult.entities_confidence * 0.4 +
      normalizationConfidence * 0.3;

    // FINAL RESPONSE
    return res.json({
      raw_text: rawText,
      appointment: {
        department: normalizeDepartment(entityResult.entities.department),
        date: normalized.date,
        time: normalized.time,
        tz: normalized.tz
      },
      confidence: Number(finalConfidence.toFixed(2)),
      status: "ok"
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      status: "error",
      message: "Internal server error"
    });
  }
});

export default router;
