const { getEvents } = require('../../utils/api');

Page({
  data: {
    events: [],
    loading: false,
    error: '',
    tagList: ['全部', '城市探索', '美食', '运动', '疗愈', '手作', '限量'],
    activeTag: '全部'
  },

  onLoad() {
    this.fetchEvents();
  },

  onPullDownRefresh() {
    this.fetchEvents(this.data.activeTag);
  },

  onShareAppMessage() {
    return {
      title: '周末活动策划 | 发现你的城市灵感',
      path: '/pages/index/index'
    };
  },

  handleTagTap(event) {
    const tag = event.currentTarget.dataset.tag;
    this.setData({ activeTag: tag });
    this.fetchEvents(tag);
  },

  fetchEvents(tag) {
    this.setData({ loading: true, error: '' });
    const filterTag = tag && tag !== '全部' ? tag : '';
    getEvents(filterTag)
      .then((events) => {
        this.setData({ events, loading: false });
        wx.stopPullDownRefresh();
      })
      .catch((error) => {
        this.setData({
          loading: false,
          error: error.error || '加载失败，请稍后重试'
        });
        wx.stopPullDownRefresh();
      });
  }
});
