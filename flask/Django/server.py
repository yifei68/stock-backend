# server.py - Flask 后端示例
from flask import Flask, request, jsonify
import baostock as bs
import pandas as pd
from flask_cors import CORS

app = Flask(__name__)
CORS(app)  # 允许跨域

@app.route('/api/login', methods=['POST'])
def login():
    """登录Baostock"""
    lg = bs.login()
    if lg.error_code == '0':
        return jsonify({'success': True, 'message': '登录成功'})
    return jsonify({'success': False, 'message': lg.error_msg})

@app.route('/api/query_history_k_data', methods=['GET'])
def query_history_k_data():
    """查询历史K线数据"""
    code = request.args.get('code', 'sz.000001')
    start_date = request.args.get('start_date', '2024-01-01')
    end_date = request.args.get('end_date', '2024-12-31')
    frequency = request.args.get('frequency', 'd')
    
    rs = bs.query_history_k_data_plus(
        code,
        "date,code,open,high,low,close,preclose,volume,amount",
        start_date=start_date,
        end_date=end_date,
        frequency=frequency,
        adjustflag="3"
    )
    
    data_list = []
    while (rs.error_code == '0') & rs.next():
        data_list.append(rs.get_row_data())
    
    df = pd.DataFrame(data_list, columns=rs.fields)
    return jsonify(df.to_dict(orient='records'))

@app.route('/api/logout', methods=['POST'])
def logout():
    """登出"""
    bs.logout()
    return jsonify({'success': True})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)