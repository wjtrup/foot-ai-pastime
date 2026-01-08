
// pages/index/index.js
Page({
  data: {
    showDisclaimer: false
  },

  // 切换声明显示/隐藏
  toggleDisclaimer() {
    this.setData({
      showDisclaimer: !this.data.showDisclaimer
    });
  },

  // 跳转到拍照页
  startTest() {
    // 使用微信轻量级反馈震动
    wx.vibrateShort({ type: 'light' });

    wx.navigateTo({
      url: '/pages/upload/upload',
      fail: (err) => {
        console.error('跳转失败', err);
        wx.showToast({
          title: '实验室入口堵住了，请稍后再试',
          icon: 'none'
        });
      }
    });
  },

  onShareAppMessage() {
    return {
      title: '这双脚一看就不简单！来足相研究所测测你的性格',
      path: '/pages/index/index',
      imageUrl: '/assets/share-cover.png' // 建议准备一张有趣的封面图
    };
  }
});
