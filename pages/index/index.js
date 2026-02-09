// pages/index/index.js
import StockApi from '../../utils/stockApi';

Page({
  data: {
    stockList: [],
    loading: false,
    filterResults: []
  },

  // 加载股票数据
  async loadStocks() {
    this.setData({ loading: true });
    
    try {
      const stocks = await StockApi.getStockList('sh');
      this.setData({ 
        stockList: stocks,
        loading: false 
      });
    } catch (error) {
      wx.showToast({
        title: '加载失败',
        icon: 'error',
        duration: 2000
      });
      this.setData({ loading: false });
    }
  },

  // 筛选股票
  async onFilter() {
    const conditions = {
      condition1: true,  // 10日内只有1次涨停
      condition2: true,  // 非上一交易日涨停
      condition3: true,  // 当前价格在涨停价95%-110%
      condition4: false, // 10日内有主力入场
      minPrice: 10,
      maxPrice: 100,
      market: 'sh'
    };

    wx.showLoading({ title: '筛选中...' });
    
    try {
      const results = await StockApi.filterStocks(conditions);
      this.setData({ filterResults: results });
      
      wx.hideLoading();
      wx.showToast({
        title: `找到${results.length}只股票`,
        icon: 'success'
      });
    } catch (error) {
      wx.hideLoading();
      wx.showToast({
        title: '筛选失败',
        icon: 'error'
      });
    }
  },

  onLoad() {
    this.loadStocks();
  }
});