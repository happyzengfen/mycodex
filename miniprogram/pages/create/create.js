const { createEvent } = require('../../utils/api');

Page({
  data: {
    title: '',
    location: '',
    start_time: '',
    end_time: '',
    description: '',
    tags: '',
    capacity: '',
    submitting: false
  },

  handleInput(event) {
    const { field } = event.currentTarget.dataset;
    this.setData({ [field]: event.detail.value });
  },

  handleSubmit() {
    const {
      title,
      location,
      start_time,
      end_time,
      description,
      tags,
      capacity
    } = this.data;

    if (!title || !location || !start_time || !end_time || !description) {
      wx.showToast({ title: '请完整填写基础信息', icon: 'none' });
      return;
    }

    const payload = {
      title,
      location,
      start_time,
      end_time,
      description,
      tags: tags ? tags.split(/[，,\s]+/).filter(Boolean) : []
    };

    if (capacity) {
      const parsed = parseInt(capacity, 10);
      if (Number.isNaN(parsed) || parsed <= 0) {
        wx.showToast({ title: '名额请填写正整数', icon: 'none' });
        return;
      }
      payload.capacity = parsed;
    }

    this.setData({ submitting: true });
    createEvent(payload)
      .then((event) => {
        wx.showToast({ title: '发布成功', icon: 'success' });
        this.setData({
          title: '',
          location: '',
          start_time: '',
          end_time: '',
          description: '',
          tags: '',
          capacity: '',
          submitting: false
        });
        wx.navigateTo({ url: `/pages/detail/detail?id=${event.id}` });
      })
      .catch((error) => {
        wx.showToast({ title: error.error || '发布失败', icon: 'none' });
        this.setData({ submitting: false });
      });
  }
});
