const DEPARTMENT_MAP = {
  dentist: "Dentistry",
  dentistry: "Dentistry",
  dental: "Dentistry",

  cardio: "Cardiology",
  cardiology: "Cardiology",

  ortho: "Orthopedics",
  orthopedic: "Orthopedics",

  eye: "Ophthalmology",
  ophthalmology: "Ophthalmology"
};

export function normalizeDepartment(rawDept) {
  if (!rawDept) return null;

  const key = rawDept.toLowerCase();

  for (const k in DEPARTMENT_MAP) {
    if (key.includes(k)) {
      return DEPARTMENT_MAP[k];
    }
  }

  return null;
}
