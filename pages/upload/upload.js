// 微信小程序上传页面逻辑
Page({
  data: {
    tempFilePath: ''
  },

  handleChooseImage() {
    wx.vibrateShort({ type: 'light' });
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      success: (res) => {
        this.setData({ tempFilePath: res.tempFiles[0].tempFilePath });
      }
    });
  },

  /**
   * 提交分析
   */
  async goToAnalysis() {
    if (!this.data.tempFilePath) {
      wx.showToast({ title: '请先采样脚部样本', icon: 'none' });
      return;
    }

    wx.vibrateMedium();
    wx.showLoading({ title: 'AI 实验室扫描中...' });

    try {
      const footReportService = require('../../services/footReportService.js');
      // 替换为新的方法名 generateFootReport
      const fullReport = await footReportService.generateFootReport(this.data.tempFilePath);

      wx.hideLoading();
      const query = `imagePath=${encodeURIComponent(this.data.tempFilePath)}&report=${encodeURIComponent(JSON.stringify(fullReport))}`;
      wx.navigateTo({ url: `/pages/result/result?${query}` });
    } catch (err) {
      wx.hideLoading();
      wx.showModal({
        title: '扫描中断',
        content: err.message || "报告被风吹走了，专家正在全力追赶 😂",
        showCancel: false,
        confirmText: '理解',
        success: () => {
          // 清空当前采样，鼓励用户重试
          this.setData({ tempFilePath: '' });
        }
      });
    }
  }
});