export const pwRegex = /^(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-={}\[\]:;"'<>,.?/\\|`~]).{8,16}$/;
export const validateSignup = (f) => {
  if (f.name.length < 20 || f.name.length > 60) return 'Name must be 20-60 chars';
  if (!/\S+@\S+\.\S+/.test(f.email)) return 'Invalid email';
  if (f.address && f.address.length > 400) return 'Address max 400 chars';
  if (!pwRegex.test(f.password)) return 'Password 8-16, 1 uppercase, 1 special';
  return null;
};
