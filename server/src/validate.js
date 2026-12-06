const PROPERTY_TYPES = ["apartment", "house", "building", "commercial", "portfolio", "other"];

const str = (v) => (typeof v === "string" ? v.trim() : "");

function validateLead(body = {}) {
  const errors = {};
  const data = {
    name: str(body.name),
    email: str(body.email).toLowerCase(),
    phone: str(body.phone),
    propertyType: str(body.propertyType),
    city: str(body.city),
    message: str(body.message).slice(0, 1000),
    language: body.language === "en" ? "en" : "nl",
    consent: body.consent === true,
  };

  if (data.name.length < 2 || data.name.length > 100) errors.name = "Invalid name";
  if (!/^\S+@\S+\.\S+$/.test(data.email) || data.email.length > 160)
    errors.email = "Invalid email";
  if (data.phone.replace(/\D/g, "").length < 6 || data.phone.length > 40)
    errors.phone = "Invalid phone";
  if (!PROPERTY_TYPES.includes(data.propertyType)) errors.propertyType = "Invalid property type";
  if (data.city.length < 2 || data.city.length > 100) errors.city = "Invalid city";
  if (!data.consent) errors.consent = "Consent is required";

  if (body.units !== undefined && body.units !== null && body.units !== "") {
    const n = Number(body.units);
    if (!Number.isInteger(n) || n < 1 || n > 10000) errors.units = "Invalid number of units";
    else data.units = n;
  }

  return { errors, data };
}

module.exports = { validateLead };