export const validateEmail = (email) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    );
};

export const validateCardNumber = (number) => {
  return /^\d{16}$/.test(number.replace(/\s+/g, ''));
};

export const validateExpiry = (expiry) => {
  return /^(0[1-9]|1[0-2])\/?([0-9]{4}|[0-9]{2})$/.test(expiry);
};

export const validateCVV = (cvv) => {
  return /^\d{3,4}$/.test(cvv);
};
