const { getBaseUrl } = require('../config');

const request = ({ url, method = 'GET', data = {} }) => {
  return new Promise((resolve, reject) => {
    wx.request({
      url: `${getBaseUrl()}${url}`,
      method,
      data,
      header: {
        'content-type': 'application/json'
      },
      success(res) {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(res.data);
        } else {
          reject(res.data || { error: '请求失败' });
        }
      },
      fail(error) {
        reject({ error: '网络异常', details: error });
      }
    });
  });
};

const getEvents = (tag) => {
  const options = { url: '/api/events' };
  if (tag) {
    options.data = { tag };
  }
  return request(options);
};

const getEvent = (id) => request({ url: `/api/events/${id}` });

const createEvent = (payload) => request({ url: '/api/events', method: 'POST', data: payload });

const registerEvent = (id, payload) => request({ url: `/api/events/${id}/registrations`, method: 'POST', data: payload });

module.exports = {
  getEvents,
  getEvent,
  createEvent,
  registerEvent
};
