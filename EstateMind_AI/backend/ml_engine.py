import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestRegressor
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
import pickle
import os

class ValuationModel:
    def __init__(self):
        self.model = RandomForestRegressor(n_estimators=100, random_state=42)
        self.location_encoder = LabelEncoder()
        self.is_trained = False
        self.model_path = "valuation_model.pkl"
        self.encoder_path = "location_encoder.pkl"

        # Base rates per sqft for synthetic data (Mumbai context)
        self.location_rates = {
            "Bandra West": 45000,
            "Andheri East": 22000,
            "Powai": 30000,
            "Worli": 60000,
            "Malad": 18000,
            "Juhu": 55000,
            "Colaba": 50000,
            "Goregaon": 19000,
            "Thane": 12000,
            "Navi Mumbai": 10000
        }

    def generate_synthetic_data(self, samples=5000):
        data = []
        locations = list(self.location_rates.keys())
        
        for _ in range(samples):
            loc = np.random.choice(locations)
            base_rate = self.location_rates[loc]
            
            sq_ft = int(np.random.normal(1200, 500))
            if sq_ft < 300: sq_ft = 300
            
            bhk = 1
            if sq_ft > 700: bhk = 2
            if sq_ft > 1100: bhk = 3
            if sq_ft > 1800: bhk = 4
            if sq_ft > 2500: bhk = 5
            
            bathrooms = max(1, bhk - np.random.choice([0, 1]))
            
            age = int(np.random.exponential(10))
            if age > 50: age = 50
            
            parking = np.random.choice([0, 1, 2], p=[0.3, 0.5, 0.2])
            if bhk >= 3 and parking == 0: parking = 1
            
            # Price Calculation Logic for Synthetic Dataset
            # Base price
            price = sq_ft * base_rate
            
            # Premium for extra BHK/Bathrooms (proportional, realistic)
            # Instead of adding Crores, we add a percentage premium for better layouts
            if bhk >= 3: price *= 1.10
            if bathrooms >= bhk: price *= 1.05
            
            # Age depreciation (1.5% per year up to 40%)
            depreciation = min(0.40, age * 0.015)
            price = price * (1 - depreciation)
            
            # Premium for parking (realistic 5-10 Lakhs per slot)
            price += (parking * 600000)
            
            # Very small random noise so model learns exact features (+/- 2%)
            noise = np.random.uniform(0.98, 1.02)
            price = int(price * noise)
            
            data.append([loc, sq_ft, bhk, bathrooms, age, parking, price])
            
        df = pd.DataFrame(data, columns=['location', 'sq_ft', 'bhk', 'bathrooms', 'age', 'parking', 'price'])
        return df

    def train_model(self):
        print("Generating synthetic real estate dataset...")
        df = self.generate_synthetic_data(10000)
        
        print("Training Random Forest Regressor...")
        X = df.drop('price', axis=1)
        y = df['price']
        
        X['location'] = self.location_encoder.fit_transform(X['location'])
        
        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
        self.model.fit(X_train, y_train)
        
        score = self.model.score(X_test, y_test)
        print(f"Model trained successfully! R2 Score: {score:.4f}")
        
        # Save model
        with open(self.model_path, 'wb') as f:
            pickle.dump(self.model, f)
        with open(self.encoder_path, 'wb') as f:
            pickle.dump(self.location_encoder, f)
            
        self.is_trained = True

    def load_or_train(self):
        if os.path.exists(self.model_path) and os.path.exists(self.encoder_path):
            with open(self.model_path, 'rb') as f:
                self.model = pickle.load(f)
            with open(self.encoder_path, 'rb') as f:
                self.location_encoder = pickle.load(f)
            self.is_trained = True
            print("Loaded existing model from disk.")
        else:
            self.train_model()

    def predict(self, location, sq_ft, bhk, bathrooms, age, parking):
        if not self.is_trained:
            self.load_or_train()
            
        city_multiplier = 1.0
        # Handle unseen locations gracefully by picking an average baseline
        try:
            loc_encoded = self.location_encoder.transform([location])[0]
        except ValueError:
            # Unseen location: fall back to a mid-tier location like 'Powai'
            print(f"Warning: Location '{location}' not seen in training. Defaulting to average baseline.")
            loc_encoded = self.location_encoder.transform(['Powai'])[0]
            
            # Realistic Tier-based multipliers relative to Powai (Mumbai)
            city_lower = location.lower().strip()
            city_tiers = {
                # Tier 1 (Ultra Expensive)
                "mumbai": 1.0, "south mumbai": 1.3,
                # Tier 1 (Expensive)
                "delhi": 0.6, "ncr": 0.55, "gurgaon": 0.65, "bengaluru": 0.45, "bangalore": 0.45,
                # Tier 2 (Moderate)
                "pune": 0.35, "hyderabad": 0.35, "chennai": 0.30, "noida": 0.35,
                # Tier 3 (Affordable)
                "kolkata": 0.25, "ahmedabad": 0.25, "chandigarh": 0.30, "jaipur": 0.20,
                "amritsar": 0.15, "lucknow": 0.20, "indore": 0.20, "surat": 0.22, "nagpur": 0.18
            }
            
            city_multiplier = 0.20 # Default for unknown small towns
            for key, val in city_tiers.items():
                if key in city_lower:
                    city_multiplier = val
                    break
            
        features = np.array([[loc_encoded, sq_ft, bhk, bathrooms, age, parking]])
        
        # Predict
        predicted_price = self.model.predict(features)[0]
        
        # Apply the unseen city multiplier
        predicted_price = predicted_price * city_multiplier
        
        # Feature Importance Analysis (Explainability)
        importance = self.model.feature_importances_
        feature_names = ['location', 'sq_ft', 'bhk', 'bathrooms', 'age', 'parking']
        
        impact = dict(zip(feature_names, importance))
        
        return {
            "predicted_price": int(predicted_price),
            "range_min": int(predicted_price * 0.95),
            "range_max": int(predicted_price * 1.05),
            "impact_factors": impact
        }

if __name__ == "__main__":
    engine = ValuationModel()
    engine.train_model()
    print(engine.predict("Bandra West", 1200, 3, 2, 5, 1))
