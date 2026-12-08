// 5.1 - Створення об'єкта користувача
function createPerson(name, age, city) {
  return {
    name: name,
    age: age,
    city: city,
    isStudent: true
  };
}

// 5.2 - Отримання властивості за ключем
function getProperty(obj, key) {
  // in перевіряє наявність властивості
  if (key in obj) {
    return obj[key];
  }
  return "Not found";
}

// 5.3 - Створення динамічного ключа
function createDynamicObject(key, value) {
  return { [key]: value };
}

// 5.4 - Оновлення об'єкта
function updateUserProfile(user, newAge, newCity) {
  user.age = newAge;
  user.city = newCity;
  user.isUpdated = true;
  return user;
}

// 5.5 - Видалення властивості
function removeSecretProperty(obj, propToDelete) {
  delete obj[propToDelete];
  return obj;
}

// 5.6 - Перевірка наявності властивості
function hasProperty(obj, key) {
  return key in obj;
}

// 5.7 - Порівняння посилань на об'єкти
function areSameReference(obj1, obj2) {
  return obj1 === obj2;
}

// 5.8 - Створення поверхневої копії
function cloneAndUpdateAge(user, newAge) {
  // Spread копіює властивості об'єкта
  const copy = { ...user };
  copy.age = newAge;
  return copy;
}

// 5.9 - Об'єднання двох об'єктів
function mergeConfigs(defaultConfig, customConfig) {
  // Другий об'єкт перезаписує однакові ключі
  return { ...defaultConfig, ...customConfig };
}

// 5.10 - Обмін значеннями властивостей
function swapPropertyValues(obj, key1, key2) {
  // Тимчасово зберігаємо перше значення
  let temp = obj[key1];
  obj[key1] = obj[key2];
  obj[key2] = temp;
  return obj;
}

// Експорт функцій для тестування
module.exports = {
  createPerson,
  getProperty,
  createDynamicObject,
  updateUserProfile,
  removeSecretProperty,
  hasProperty,
  areSameReference,
  cloneAndUpdateAge,
  mergeConfigs,
  swapPropertyValues
};
