/**
 * Task 5.1: Створити та повернути об'єкт користувача з властивостями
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
 * Task 5.2: Повернути значення властивості з об'єкта `obj` за динамічним ключем `key`
 */
function getProperty(obj, key) {
  return key in obj ? obj[key] : 'Not found';
}

/**
 * Task 5.3: Створити та повернути новий об'єкт з однією властивістю (обчислювані властивості)
 */
function createDynamicObject(key, value) {
  return {
    [key]: value
  };
}

/**
 * Task 5.4: Оновити переданий об'єкт `user` напряму (за посиланням)
 */
function updateUserProfile(user, newAge, newCity) {
  user.age = newAge;
  user.city = newCity;
  user.isUpdated = true;
  return user;
}

/**
 * Task 5.5: Видалити властивість з назвою `propToDelete` з об'єкта `obj`
 */
function removeSecretProperty(obj, propToDelete) {
  delete obj[propToDelete];
  return obj;
}

/**
 * Task 5.6: Перевірити за допомогою оператора `in`, чи існує в об'єкті `obj` властивість з ключем `key`
 */
function hasProperty(obj, key) {
  return key in obj;
}

/**
 * Task 5.7: Перевірити, чи посилаються змінні `obj1` та `obj2` на один і той самий об'єкт у пам'яті
 */
function areSameReference(obj1, obj2) {
  return obj1 === obj2;
}

/**
 * Task 5.8: Створити ПОВЕРХНЕВУ КОПІЮ об'єкта `user` та оновити властивість `age`
 */
function cloneAndUpdateAge(user, newAge) {
  return {
    ...user,
    age: newAge
  };
}

/**
 * Task 5.9: Об'єднати два об'єкти налаштувань `defaultConfig` та `customConfig` у НОВИЙ об'єкт
 */
function mergeConfigs(defaultConfig, customConfig) {
  return {
    ...defaultConfig,
    ...customConfig
  };
}

/**
 * Task 5.10: Поміняти місцями значення двох властивостей `key1` та `key2` в об'єкті `obj`
 */
function swapPropertyValues(obj, key1, key2) {
  const temp = obj[key1];
  obj[key1] = obj[key2];
  obj[key2] = temp;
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