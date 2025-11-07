const { getEvent, registerEvent } = require('../../utils/api');

Page({
  data: {
    eventId: '',
    event: null,
    loading: true,
    error: '',
    name: '',
    contact: '',
    submitting: false,
    successMessage: ''
  },

  onLoad(options) {
    if (options && options.id) {
      this.setData({ eventId: options.id });
      this.fetchEvent(options.id);
    }
  },

  onPullDownRefresh() {
    if (this.data.eventId) {
      this.fetchEvent(this.data.eventId);
    }
  },

  handleInput(event) {
    const { field } = event.currentTarget.dataset;
    this.setData({ [field]: event.detail.value });
  },

  fetchEvent(id) {
    this.setData({ loading: true, error: '', successMessage: '' });
    getEvent(id)
      .then((event) => {
        this.setData({ event, loading: false });
        wx.stopPullDownRefresh();
      })
      .catch((error) => {
        this.setData({
          loading: false,
          error: error.error || '无法获取活动详情'
        });
        wx.stopPullDownRefresh();
      });
  },

  handleRegister() {
    if (!this.data.name || !this.data.contact) {
      wx.showToast({ title: '请填写姓名和联系方式', icon: 'none' });
      return;
    }

    this.setData({ submitting: true });
    registerEvent(this.data.eventId, {
      name: this.data.name,
      contact: this.data.contact
    })
      .then((registration) => {
        wx.showToast({ title: '报名成功', icon: 'success' });
        this.setData({
          submitting: false,
          name: '',
          contact: '',
          successMessage: '报名成功，我们会尽快与您确认。'
        });
        this.fetchEvent(this.data.eventId);
      })
      .catch((error) => {
        wx.showToast({ title: error.error || '报名失败', icon: 'none' });
        this.setData({ submitting: false });
      });
  }
});
