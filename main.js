console.log('#8. JavaScript homework example file');

function createDomElement(tagName, textContent, container) {
  var el = document.createElement(String(tagName));
  el.textContent = String(textContent);
  container.appendChild(el);
  return el;
}

function setUserInfoCookie(key, value) {
  var payload = String(key) + '=' + String(value);
  document.cookie = 'userInfo=' + encodeURIComponent(payload) + '; Max-Age=10; Path=/; SameSite=Lax';
  console.log('Cookie saved: ' + String(key) + '=' + String(value));
}

function saveUserInfo(key, value) {
  sessionStorage.setItem(String(key), String(value));
  console.log('Saved ' + String(key) + ': ' + String(value));
}

function getUserInfo(key) {
  var value = sessionStorage.getItem(String(key));
  console.log('Retrieved ' + String(key) + ': ' + value);
  return value;
}

(function (root) {
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
      createDomElement: createDomElement,
      setUserInfoCookie: setUserInfoCookie,
      saveUserInfo: saveUserInfo,
      getUserInfo: getUserInfo
    };
  } else {
    root.createDomElement = createDomElement;
    root.setUserInfoCookie = setUserInfoCookie;
    root.saveUserInfo = saveUserInfo;
    root.getUserInfo = getUserInfo;
  }
})(this);
