import requests
import sys

def test_api(location, sq_ft, bhk, bathrooms, age, parking):
    resp = requests.post('http://127.0.0.1:8004/api/predict', json={
        "location": location,
        "sq_ft": sq_ft,
        "bhk": bhk,
        "bathrooms": bathrooms,
        "age": age,
        "parking": parking
    })
    data = resp.json()
    # Print ascii only
    print(f"{location} {sq_ft}sqft, {bhk}BHK: Price={data['price'].encode('ascii', 'ignore').decode('ascii')}")

test_api("amritsar", 1200, 2, 2, 5, 1)
test_api("amritsar", 2500, 4, 3, 10, 2)
test_api("amritsar", 5000, 6, 4, 2, 4)
