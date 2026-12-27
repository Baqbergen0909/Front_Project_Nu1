export const formatPrice = (price) => `${Number(price).toLocaleString("ru-RU")} ₸`;

export const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);