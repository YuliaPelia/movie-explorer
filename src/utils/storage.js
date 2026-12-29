// localStorage може бути недоступний (приватний режим) або переповнений,
// тому помилки не повинні ламати застосунок
export const loadItem = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch (err) {
    console.error(err);
    return null;
  }
};

export const loadList = (key) => {
  const list = loadItem(key);
  return Array.isArray(list) ? list : [];
};

export const saveItem = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(err);
  }
};

export const removeItem = (key) => {
  try {
    localStorage.removeItem(key);
  } catch (err) {
    console.error(err);
  }
};
