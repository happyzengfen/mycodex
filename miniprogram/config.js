const getBaseUrl = () => {
  if (typeof getApp === 'function') {
    const app = getApp();
    if (app && app.globalData && app.globalData.baseUrl) {
      return app.globalData.baseUrl;
    }
  }
  return 'http://127.0.0.1:5000';
};

module.exports = {
  getBaseUrl
};
