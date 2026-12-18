
# 🏡 Lahore House Price Prediction System

A Machine Learning-based web application that predicts house prices in Lahore, Pakistan, using property details such as location, covered area, number of bedrooms, and bathrooms.

The project combines a trained Machine Learning model, a FastAPI backend, and a responsive web interface to provide estimated property prices in PKR.

## 📌 Project Overview

The purpose of this project is to estimate residential property prices in different areas of Lahore using historical housing data.

Multiple Machine Learning regression algorithms are trained and evaluated. The best-performing model is selected based on its R² score and saved for future predictions.

Users can enter property details through a web interface and receive an estimated house price.

## ✨ Features

- Predict house prices in Lahore, Pakistan.
- Searchable location selection.
- Property area input in square feet.
- Bedrooms and bathrooms input.
- Automatic property price estimation in PKR.
- Multiple Machine Learning algorithms for model comparison.
- Automated best-model selection using R² score.
- FastAPI-powered prediction backend.
- Responsive web-based user interface.
- Pre-trained model for predictions without retraining.

## 🧠 Machine Learning

### Algorithms Evaluated

The following regression algorithms are compared during model training:

1. Linear Regression
2. Ridge Regression
3. Random Forest Regressor
4. Extra Trees Regressor

The model with the highest R² score is selected as the final prediction model.

### Data Preprocessing

The project includes:

- Converting Marla and Kanal into square feet.
- Handling property location through One-Hot Encoding.
- Scaling numerical features using StandardScaler.
- Preparing training and testing datasets.
- Comparing models using R² score and Mean Absolute Error (MAE).

### Model Input Features

| Feature | Description |
|---|---|
| Location | Property location in Lahore |
| Area (sq ft) | Covered area in square feet |
| Bedrooms | Number of bedrooms |
| Bathrooms | Number of bathrooms |

## 📊 Dataset

**Dataset:** Housing Prices in Lahore, Pakistan

**Source:** Kaggle

[View Dataset on Kaggle](https://www.kaggle.com/datasets/talhabarkaatahmad/housing-prices-in-lahore-pakistan)

The dataset contains property information, including location, area, property type, bedrooms, bathrooms, and prices.

## 🛠️ Technologies Used

**Programming Language**
- Python

**Machine Learning & Data Processing**
- NumPy
- Pandas
- Scikit-learn
- Joblib

**Backend**
- FastAPI
- Uvicorn
- Pydantic

**Frontend**
- HTML5
- CSS3
- JavaScript

**Development Tools**
- Jupyter Notebook
- VS Code
- Git & GitHub

## 📂 Project Structure

```text
House-Price-Prediction/
│
├── model/
│   ├── dataset/
│   │   └── lahore_housing_prices.csv
│   │
│   ├── home_prices_model.pickle
│   ├── columns.json
│   ├── location_encoder.json
│   └── model.ipynb
│
├── src/
│   └── predict.py
│
├── static/
│   ├── index.html
│   ├── styles.css
│   └── app.js
│
├── main.py
├── requirements.txt
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run the project locally.

### 1. Clone the Repository

```bash
git clone https://github.com/yasirafridi993/House-Price-Prediction.git
```

### 2. Navigate to the Project Directory

```bash
cd House-Price-Prediction
```

### 3. Create a Virtual Environment

```bash
python -m venv venv
```

### 4. Activate the Virtual Environment

**Windows:**

```bash
venv\Scripts\activate
```

**Linux / macOS:**

```bash
source venv/bin/activate
```

### 5. Install Dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the Application

```bash
uvicorn main:app --reload
```

### 7. Open in Your Browser

Visit:

```text
http://127.0.0.1:8000
```

The web application will be available in your browser.

## 🔌 API Endpoints

The application provides the following API endpoints:

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Opens the web application |
| GET | `/health` | Checks API health |
| GET | `/locations` | Retrieves available locations |
| POST | `/predict` | Predicts house prices |

### Prediction Request Example

**POST** `/predict`

```json
{
    "area_sqft": 2722.5,
    "location": "DHA Defence, Lahore, Punjab",
    "bedrooms": 5,
    "baths": 5
}
```

The API returns the predicted property price:

```json
{
    "predicted_price": 75500000.0
}
```

*The example response is illustrative. Actual predictions depend on the trained model and input values.*

### API Documentation

FastAPI automatically provides interactive API documentation.

- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

## 📈 Future Improvements

- Improve model performance and prediction accuracy.
- Experiment with additional regression algorithms.
- Expand the dataset with updated property listings.
- Deploy the application online.
- Add more property-related features.

## ⚠️ Disclaimer

This application provides estimated property prices based on historical housing data. Predictions are not official property valuations and actual market prices may vary.

## 👨‍💻 Author

**Yasir Afridi**

BS Computer Science Student | Machine Learning & Python Developer

- GitHub: [@yasirafridi993](https://github.com/yasirafridi993)

---

⭐ If you find this project useful, consider giving this repository a star!
