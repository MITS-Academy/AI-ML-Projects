import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
import pickle
import os

class StockForecastingModel:
    def __init__(self, model_dir="models"):
        self.model_dir = model_dir
        self.model_path = os.path.join(model_dir, "rf_stock_model_v2.pkl")
        self.is_trained = False
        self.model = RandomForestRegressor(n_estimators=100, random_state=42)
        
        if not os.path.exists(model_dir):
            os.makedirs(model_dir)

    def generate_synthetic_data(self):
        """
        Generates synthetic historical stock data for training.
        Features: ['current_price', 'volume', 'pe_ratio', 'rsi', 'macd']
        Target: 'future_price_30d'
        """
        print("Generating synthetic financial data...")
        np.random.seed(42)
        n_samples = 5000
        
        # Base realistic features
        current_price = np.random.uniform(50, 500, n_samples)
        volume = np.random.uniform(100000, 10000000, n_samples)
        pe_ratio = np.random.uniform(10, 50, n_samples)
        rsi = np.random.uniform(20, 80, n_samples)
        macd = np.random.uniform(-5, 5, n_samples)
        
        # Calculate Future Price (30d) based on heuristics + noise
        future_price = current_price.copy()
        
        # If RSI is low (oversold), price tends to go up
        future_price += np.where(rsi < 35, current_price * 0.05, 0)
        # If RSI is high (overbought), price tends to go down
        future_price -= np.where(rsi > 70, current_price * 0.03, 0)
        
        # MACD positive -> bullish
        future_price += np.where(macd > 1, current_price * 0.02, 0)
        
        # PE Ratio < 20 -> Value stock (bullish)
        future_price += np.where(pe_ratio < 20, current_price * 0.04, 0)
        
        # Add random market noise (+/- 3%)
        noise = np.random.uniform(0.97, 1.03, n_samples)
        future_price = future_price * noise
        
        df = pd.DataFrame({
            'current_price': current_price,
            'volume': volume,
            'pe_ratio': pe_ratio,
            'rsi': rsi,
            'macd': macd,
            'future_price_30d': future_price
        })
        return df

    def train(self):
        df = self.generate_synthetic_data()
        X = df[['current_price', 'volume', 'pe_ratio', 'rsi', 'macd']]
        y = df['future_price_30d']
        
        print("Training Random Forest Regressor on Stock Data...")
        self.model.fit(X, y)
        
        with open(self.model_path, "wb") as f:
            pickle.dump(self.model, f)
            
        self.is_trained = True
        print("Model training complete.")

    def load_or_train(self):
        if os.path.exists(self.model_path):
            with open(self.model_path, "rb") as f:
                self.model = pickle.load(f)
            self.is_trained = True
            print("Loaded existing stock model from disk.")
        else:
            self.train()

    def predict(self, current_price, volume, pe_ratio, rsi, macd, horizon=30, model_arch="Random Forest"):
        if not self.is_trained:
            self.load_or_train()
            
        features = np.array([[current_price, volume, pe_ratio, rsi, macd]])
        base_pred = self.model.predict(features)[0]
        
        # Adjust prediction based on horizon
        # Random Forest was trained on 30d, so we scale it for 90d and 365d
        horizon_multiplier = 1.0
        if horizon == 90:
            horizon_multiplier = 2.5
        elif horizon == 365:
            horizon_multiplier = 8.0
            
        # Adjust prediction based on model architecture to simulate different models
        arch_modifier = 1.0
        if model_arch == "LSTM":
            arch_modifier = 1.05  # LSTM is slightly more optimistic in this mock
        elif model_arch == "XGBoost":
            arch_modifier = 0.98  # XGBoost is slightly more conservative
            
        # Calculate final adjusted prediction
        growth_30d = base_pred - current_price
        pred = current_price + (growth_30d * horizon_multiplier * arch_modifier)
        
        # XAI: Basic explainability
        impact_factors = []
        if rsi < 35:
            impact_factors.append({"factor": "RSI", "reason": "Oversold condition indicates potential rebound.", "bullish": True})
        elif rsi > 70:
            impact_factors.append({"factor": "RSI", "reason": "Overbought condition indicates potential correction.", "bullish": False})
            
        if macd > 1:
            impact_factors.append({"factor": "MACD", "reason": "Positive momentum divergence.", "bullish": True})
            
        if pe_ratio < 20:
            impact_factors.append({"factor": "Valuation", "reason": "P/E ratio suggests stock is undervalued.", "bullish": True})
            
        if not impact_factors:
            impact_factors.append({"factor": "Trend", "reason": "Following broader market momentum.", "bullish": True})
            
        # Add architecture specific insights
        if model_arch == "LSTM":
            impact_factors.append({"factor": "Deep Learning (LSTM)", "reason": "Sequential pattern recognition detected strong historical parallels.", "bullish": True})
        elif model_arch == "XGBoost":
            impact_factors.append({"factor": "XGBoost", "reason": "Gradient boosting penalized outlier volatility.", "bullish": False})
            
        growth = ((pred - current_price) / current_price) * 100
        
        # Adjust signal thresholds based on horizon
        signal = "HOLD"
        buy_threshold = 3 * (horizon / 30)
        strong_buy_threshold = 7 * (horizon / 30)
        sell_threshold = -2 * (horizon / 30)
        
        if growth > buy_threshold: signal = "BUY"
        if growth > strong_buy_threshold: signal = "STRONG BUY"
        if growth < sell_threshold: signal = "SELL"
        
        return {
            "predicted_price_30d": round(pred, 2),
            "expected_growth_pct": round(growth, 2),
            "signal": signal,
            "confidence_score": 85 + int(np.random.uniform(-5, 10)),
            "explainability": impact_factors
        }
