# app/main.py - 最终版本
from flask import Flask, jsonify
from flask_cors import CORS
import os

# 创建应用
app = Flask(__name__)

# 配置
app.config['JSON_AS_ASCII'] = False
app.config['SECRET_KEY'] = os.environ.get('SECRET_KEY', 'dev-secret-key')

# 配置CORS - Vercel需要
CORS(app)

# 导入你的API
try:
    from app.api.stock import stock_bp
    from app.api.data import data_bp
    app.register_blueprint(stock_bp, url_prefix='/api/stock')
    app.register_blueprint(data_bp, url_prefix='/api/data')
    print("✅ API蓝图注册成功")
except Exception as e:
    print(f"⚠️  注册蓝图时出错: {e}")

@app.route('/')
def home():
    return jsonify({
        "message": "股票数据API服务已启动",
        "status": "running",
        "endpoints": {
            "健康检查": "/api/data/health",
            "股票列表": "/api/stock/list?market=sh",
            "筛选股票": "POST /api/stock/filter"
        }
    })

@app.route('/api/health')
def health():
    return jsonify({"status": "healthy", "service": "stock-api"})

# 这个很重要：Vercel需要这个
if __name__ == "__main__":
    app.run(debug=True)