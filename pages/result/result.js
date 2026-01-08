Page({
  data: {
    imagePath: '',
    report: null,
    timestamp: ''
  },

  onLoad(options) {
    if (options.report) {
      try {
        const report = JSON.parse(decodeURIComponent(options.report));
        this.setData({
          imagePath: decodeURIComponent(options.imagePath),
          report: report,
          timestamp: Math.random().toString(36).substring(2, 8).toUpperCase()
        });
      } catch (e) {
        console.error('报告解析失败', e);
        wx.showToast({
          title: '报告被风吹走了，请重试',
          icon: 'none'
        });
        setTimeout(() => wx.navigateBack(), 2000);
      }
    }
  },

  // 再测一次
  handleRetest() {
    wx.vibrateShort({ type: 'light' });
    wx.reLaunch({
      url: '/pages/index/index'
    });
  },

  // 微信原生分享
  onShareAppMessage() {
    const title = `我的脚被 AI 看穿了！它说我是“${this.data.report.title}” 😂`;
    return {
      title: title,
      path: '/pages/index/index',
      imageUrl: this.data.imagePath // 使用用户拍摄的照片作为分享图，增加点击率
    };
  },

  // 分享到朋友圈
  onShareTimeline() {
    return {
      title: `AI 鉴定我的脚型为：${this.data.report.title}，快来测测你的性格代码！`,
      query: 'from=timeline'
    };
  }
});