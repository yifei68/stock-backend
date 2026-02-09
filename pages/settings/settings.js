// pages/settings/settings.js
Page({
  data: {
    // 涨停板条件
    condition1: true,
    condition2: true,
    condition3: true,
    condition4: false,
    
    // 价格范围
    minPrice: '10',
    maxPrice: '100',
    priceSlider: [10, 100],
    
    // 市场切换
    currentMarket: 'sh',
    
    // 其他设置
    showFavoritesOnly: false,
    enableNotifications: true,
    autoUpdate: true,
  },

  // 切换条件
  toggleCondition1(e) {
    this.setData({ condition1: e.detail.value });
  },
  toggleCondition2(e) {
    this.setData({ condition2: e.detail.value });
  },
  toggleCondition3(e) {
    this.setData({ condition3: e.detail.value });
  },
  toggleCondition4(e) {
    this.setData({ condition4: e.detail.value });
  },

  // 价格输入
  onMinPriceInput(e) {
    this.setData({ 
      minPrice: e.detail.value,
      priceSlider: [parseInt(e.detail.value) || 0, this.data.priceSlider[1]]
    });
  },
  onMaxPriceInput(e) {
    this.setData({ 
      maxPrice: e.detail.value,
      priceSlider: [this.data.priceSlider[0], parseInt(e.detail.value) || 500]
    });
  },

  // 滑块变化
  onPriceSliderChange(e) {
    const value = e.detail.value;
    this.setData({
      minPrice: value[0].toString(),
      maxPrice: value[1].toString(),
      priceSlider: value
    });
  },

  // 切换市场
  switchMarket(e) {
    const market = e.currentTarget.dataset.market;
    this.setData({ currentMarket: market });
  },

  // 其他设置切换
  toggleFavorites(e) {
    this.setData({ showFavoritesOnly: e.detail.value });
  },
  toggleNotifications(e) {
    this.setData({ enableNotifications: e.detail.value });
  },
  toggleAutoUpdate(e) {
    this.setData({ autoUpdate: e.detail.value });
  },

  // 恢复默认设置
  resetSettings() {
    wx.showModal({
      title: '确认恢复',
      content: '是否恢复所有设置为默认值？',
      success: (res) => {
        if (res.confirm) {
          this.setData({
            condition1: true,
            condition2: true,
            condition3: true,
            condition4: false,
            minPrice: '10',
            maxPrice: '100',
            priceSlider: [10, 100],
            currentMarket: 'sh',
            showFavoritesOnly: false,
            enableNotifications: true,
            autoUpdate: true,
          });
          wx.showToast({
            title: '已恢复默认',
            icon: 'success',
            duration: 1500
          });
        }
      }
    });
  },

  // 保存设置
  saveSettings() {
    // 这里可以添加保存到本地存储或服务器的逻辑
    const settings = {
      conditions: {
        condition1: this.data.condition1,
        condition2: this.data.condition2,
        condition3: this.data.condition3,
        condition4: this.data.condition4,
      },
      priceRange: {
        min: this.data.minPrice,
        max: this.data.maxPrice,
      },
      market: this.data.currentMarket,
      other: {
        showFavoritesOnly: this.data.showFavoritesOnly,
        enableNotifications: this.data.enableNotifications,
        autoUpdate: this.data.autoUpdate,
      }
    };

    // 保存到本地存储
    wx.setStorageSync('stockSettings', settings);
    
    // 提示保存成功
    wx.showToast({
      title: '设置已保存',
      icon: 'success',
      duration: 2000,
      success: () => {
        // 返回上一页
        setTimeout(() => {
          wx.navigateBack();
        }, 1500);
      }
    });
  },

  onLoad() {
    // 加载保存的设置
    const savedSettings = wx.getStorageSync('stockSettings');
    if (savedSettings) {
      this.setData({
        condition1: savedSettings.conditions?.condition1 ?? true,
        condition2: savedSettings.conditions?.condition2 ?? true,
        condition3: savedSettings.conditions?.condition3 ?? true,
        condition4: savedSettings.conditions?.condition4 ?? false,
        minPrice: savedSettings.priceRange?.min ?? '10',
        maxPrice: savedSettings.priceRange?.max ?? '100',
        currentMarket: savedSettings.market ?? 'sh',
        showFavoritesOnly: savedSettings.other?.showFavoritesOnly ?? false,
        enableNotifications: savedSettings.other?.enableNotifications ?? true,
        autoUpdate: savedSettings.other?.autoUpdate ?? true,
      });
    }
  }
});