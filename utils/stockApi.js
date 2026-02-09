// utils/stockApi.js
const API_BASE_URL = 'https://your-backend-domain.com'; // 替换为你的后端地址

class StockApi {
  /**
   * 获取股票列表
   */
  static async getStockList(market = 'sh') {
    try {
      const res = await wx.request({
        url: `${API_BASE_URL}/api/stocks`,
        method: 'GET',
        data: { market },
        timeout: 10000
      });
      return res.data;
    } catch (error) {
      console.error('获取股票列表失败:', error);
      throw error;
    }
  }

  /**
   * 获取股票历史K线数据
   */
  static async getHistoryKData(code, startDate, endDate, frequency = 'd') {
    try {
      const res = await wx.request({
        url: `${API_BASE_URL}/api/query_history_k_data`,
        method: 'GET',
        data: {
          code,
          start_date: startDate,
          end_date: endDate,
          frequency
        }
      });
      return res.data;
    } catch (error) {
      console.error('获取K线数据失败:', error);
      throw error;
    }
  }

  /**
   * 获取实时行情数据
   */
  static async getRealTimeQuotes(codes) {
    try {
      const res = await wx.request({
        url: `${API_BASE_URL}/api/realtime`,
        method: 'POST',
        data: { codes: Array.isArray(codes) ? codes : [codes] }
      });
      return res.data;
    } catch (error) {
      console.error('获取实时行情失败:', error);
      throw error;
    }
  }

  /**
   * 根据条件筛选股票
   */
  static async filterStocks(conditions) {
    try {
      const res = await wx.request({
        url: `${API_BASE_URL}/api/filter`,
        method: 'POST',
        data: conditions
      });
      return res.data;
    } catch (error) {
      console.error('筛选股票失败:', error);
      throw error;
    }
  }
}

export default StockApi;