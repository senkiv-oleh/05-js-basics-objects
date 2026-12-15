/**
 * Task 5.1: Create a person object. isStudent defaults to true.
 * @param {string} name
 * @param {number} age
 * @param {string} city
 * @returns {{name: string, age: number, city: string, isStudent: boolean}}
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
 * Task 5.2: Return an object's property by a dynamic key, or "Not found".
 * @param {Object} obj
 * @param {string} key
 * @returns {*}
 */
function getProperty(obj, key) {
  return key in obj ? obj[key] : 'Not found';
}

/**
 * Task 5.3: Create an object using a computed property name.
 * @param {string} key
 * @param {*} value
 * @returns {Object}
 */
function createDynamicObject(key, value) {
  return { [key]: value };
}

/**
 * Task 5.4: Update the given user object in place and return it.
 * @param {Object} user
 * @param {number} newAge
 * @param {string} newCity
 * @returns {Object}
 */
function updateUserProfile(user, newAge, newCity) {
  user.age = newAge;
  user.city = newCity;
  user.isUpdated = true;
  return user;
}

/**
 * Task 5.5: Delete a named property from the object and return it.
 * @param {Object} obj
 * @param {string} propToDelete
 * @returns {Object}
 */
function removeSecretProperty(obj, propToDelete) {
  delete obj[propToDelete];
  return obj;
}

/**
 * Task 5.6: Check whether a property exists, even if its value is undefined.
 * @param {Object} obj
 * @param {string} key
 * @returns {boolean}
 */
function hasProperty(obj, key) {
  return key in obj;
}

/**
 * Task 5.7: Check whether two variables refer to the same object.
 * @param {Object} obj1
 * @param {Object} obj2
 * @returns {boolean}
 */
function areSameReference(obj1, obj2) {
  return obj1 === obj2;
}

/**
 * Task 5.8: Make a shallow copy and update its age without changing user.
 * @param {Object} user
 * @param {number} newAge
 * @returns {Object}
 */
function cloneAndUpdateAge(user, newAge) {
  return { ...user, age: newAge };
}

/**
 * Task 5.9: Merge two configs into a new object; custom values take priority.
 * @param {Object} defaultConfig
 * @param {Object} customConfig
 * @returns {Object}
 */
function mergeConfigs(defaultConfig, customConfig) {
  return { ...defaultConfig, ...customConfig };
}

/**
 * Task 5.10: Swap two property values in place and return the object.
 * @param {Object} obj
 * @param {string} key1
 * @param {string} key2
 * @returns {Object}
 */
function swapPropertyValues(obj, key1, key2) {
  const temporaryValue = obj[key1];
  obj[key1] = obj[key2];
  obj[key2] = temporaryValue;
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
