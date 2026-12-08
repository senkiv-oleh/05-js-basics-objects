
/**
 * Task 5.1
 */
function createPerson(name, age, city) {
  return {
    name: name,
    age: age,
    city: city,
    isStudent: true
  };
}

/**
 * Task 5.2
 */
function getProperty(obj, key) {
  if (key in obj) {
    return obj[key];
  }

  return "Not found";
}

/**
 * Task 5.3
 */
function createDynamicObject(key, value) {
  return {
    [key]: value
  };
}

/**
 * Task 5.4
 */
function updateUserProfile(user, newAge, newCity) {
  user.age = newAge;
  user.city = newCity;
  user.isUpdated = true;

  return user;
}

/**
 * Task 5.5
 */
function removeSecretProperty(obj, propToDelete) {
  delete obj[propToDelete];

  return obj;
}

/**
 * Task 5.6
 */
function hasProperty(obj, key) {
  return key in obj;
}

/**
 * Task 5.7
 */
function areSameReference(obj1, obj2) {
  return obj1 === obj2;
}

/**
 * Task 5.8
 */
function cloneAndUpdateAge(user, newAge) {
  const newUser = { ...user };

  newUser.age = newAge;

  return newUser;
}

/**
 * Task 5.9
 */
function mergeConfigs(defaultConfig, customConfig) {
  return {
    ...defaultConfig,
    ...customConfig
  };
}

/**
 * Task 5.10
 */
function swapPropertyValues(obj, key1, key2) {
  let temp = obj[key1];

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
