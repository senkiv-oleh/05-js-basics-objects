/**
 * Task 5.1: Створити та повернути об'єкт користувача (isStudent за замовчуванням true)
 */
function createPerson(name, age, city) {
  return {
    name,
    age,
    city,
    isStudent: true
  };
}

/**
 * Task 5.2: Повернути значення властивості за динамічним ключем або "Not found"
 */
function getProperty(obj, key) {
  if (key in obj) {
    return obj[key];
  }
  return 'Not found';
}

/**
 * Task 5.3: Створити об'єкт з обчислюваною властивістю
 */
function createDynamicObject(key, value) {
  return { [key]: value };
}

/**
 * Task 5.4: Оновити об'єкт user напряму (за посиланням)
 */
function updateUserProfile(user, newAge, newCity) {
  user.age = newAge;
  user.city = newCity;
  user.isUpdated = true;
  return user;
}

/**
 * Task 5.5: Видалити властивість за допомогою delete
 */
function removeSecretProperty(obj, propToDelete) {
  delete obj[propToDelete];
  return obj;
}

/**
 * Task 5.6: Перевірити наявність властивості оператором in
 */
function hasProperty(obj, key) {
  return key in obj;
}

/**
 * Task 5.7: Перевірити, чи це одне й те саме посилання
 */
function areSameReference(obj1, obj2) {
  return obj1 === obj2;
}

/**
 * Task 5.8: Поверхнева копія з новим age (оригінал не змінюється)
 */
function cloneAndUpdateAge(user, newAge) {
  return { ...user, age: newAge };
}

/**
 * Task 5.9: Об'єднати два об'єкти налаштувань у новий об'єкт
 */
function mergeConfigs(defaultConfig, customConfig) {
  return { ...defaultConfig, ...customConfig };
}

/**
 * Task 5.10: Поміняти місцями значення двох властивостей (за посиланням)
 */
function swapPropertyValues(obj, key1, key2) {
  [obj[key1], obj[key2]] = [obj[key2], obj[key1]];
  return obj;
}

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
