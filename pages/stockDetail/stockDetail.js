// pages/stockDetail/stockDetail.js
Page({
  data: {
    stockInfo: {},
    conditions: []
  },

  onLoad(options) {
    const code = options.code
    this.loadStockDetail(code)
  },

  // 加载股票详情
  async loadStockDetail(code) {
    wx.showLoading({ title: '加载中...' })
    
    try {
      // 这里应该调用API获取股票详情
      const stockInfo = await this.getStockInfoFromAPI(code)
      
      this.setData({
        stockInfo: stockInfo,
        conditions: this.generateConditions(stockInfo)
      })
      
    } catch (error) {
      console.error('加载股票详情失败:', error)
      wx.showToast({
        title: '加载失败',
        icon: 'error'
      })
    } finally {
      wx.hideLoading()
    }
  },

  // 模拟API调用
  async getStockInfoFromAPI(code) {
    // 这里应该调用真实API
    return new Promise(resolve => {
      setTimeout(() => {
        const mockData = {
          code: code,
          name: this.getStockNameByCode(code),
          currentPrice: (Math.random() * 100 + 10).toFixed(2),
          change: (Math.random() * 10 - 5).toFixed(2),
          ztDate: '2024-01-15',
          ztPrice: (Math.random() * 110 + 10).toFixed(2),
          priceRatio: '105.5',
          marketName: this.getMarketName(code)
        }
        resolve(mockData)
      }, 500)
    })
  },

  // 根据代码获取股票名称
  getStockNameByCode(code) {
    const stockMap = {
      '600000': '浦发银行',
      '600001': '邯郸钢铁',
      '000001': '平安银行',
      '000002': '万科A',
      '300001': '特锐德',
      '688001': '华兴源创'
    }
    return stockMap[code] || '未知股票'
  },

  // 获取市场名称
  getMarketName(code) {
    if (code.startsWith('688')) return '科创板'
    if (code.startsWith('300')) return '创业板'
    if (code.startsWith('600') || code.startsWith('601')) return '沪市'
    if (code.startsWith('000') || code.startsWith('002')) return '深市'
    return '其他'
  },

  // 生成条件列表
  generateConditions(stockInfo) {
    return [
      {
        text: '10日内只有1次涨停',
        met: Math.random() > 0.3,
        detail: '最近10个交易日内仅出现1次涨停'
      },
      {
        text: '非上一交易日涨停',
        met: Math.random() > 0.3,
        detail: '最近一次涨停不是上一交易日'
      },
      {
        text: '当前价格在涨停价95%-110%之间',
        met: Math.random() > 0.3,
        detail: `当前价格${stockInfo.currentPrice}，涨停价${stockInfo.ztPrice}`
      },
      {
        text: '10日内有主力入场迹象',
        met: Math.random() > 0.3,
        detail: '检测到主力资金流入信号'
      }
    ]
  }
})