from pathlib import Path
import json
import joblib
import pandas as pd


BASE_DIR = Path(__file__).resolve().parent.parent
MODEL_PATH = BASE_DIR / "model" / "home_prices_model.pickle"
COLUMNS_PATH = BASE_DIR / "model" / "columns.json"


if not MODEL_PATH.exists():
    raise FileNotFoundError(f"Model file not found: {MODEL_PATH}")

model = joblib.load(MODEL_PATH)


if not COLUMNS_PATH.exists():
    raise FileNotFoundError(f"columns.json not found: {COLUMNS_PATH}")

with open(COLUMNS_PATH, "r", encoding="utf-8") as file:
    columns_data = json.load(file)

ALL_COLUMNS = columns_data["data_columns"] if isinstance(columns_data, dict) else columns_data


def get_location_names() -> list[str]:
    preprocessor = getattr(model, "named_steps", {}).get("preprocessor")
    if preprocessor is not None:
        for name, transformer, columns in preprocessor.transformers:
            if name == "location" and hasattr(transformer, "categories_"):
                return sorted(
                    [str(location).strip() for location in transformer.categories_[0]],
                    key=str.lower,
                )

    location_encoder_path = BASE_DIR / "model" / "location_encoder.json"
    if location_encoder_path.exists():
        with open(location_encoder_path, "r", encoding="utf-8") as file:
            try:
                encoder_data = json.load(file)
                locations = encoder_data.get("location_encoder", [])
                if locations:
                    return sorted([str(location).strip() for location in locations], key=str.lower)
            except json.JSONDecodeError:
                pass

    dataset_path = BASE_DIR / "model" / "dataset" / "lahore_housing_prices.csv"
    if dataset_path.exists():
        dataset = pd.read_csv(dataset_path)
        locations = sorted(
            dataset["Location"].dropna().str.strip().str.lower().unique().tolist(),
            key=str.lower,
        )
        if locations:
            return locations

    return []


LOCATIONS = get_location_names()
LOCATION_MAP = {location.lower(): location for location in LOCATIONS}


def get_locations() -> list[str]:
    return LOCATIONS


def predict_house_price(area_sqft: float, location: str, bedrooms: int, baths: int) -> float:
    location_clean = location.strip().lower()
    if location_clean not in LOCATION_MAP:
        raise ValueError(f"Location '{location}' is not available.")

    input_dataframe = pd.DataFrame([{
        "area_sqft": area_sqft,
        "bath(s)": baths,
        "bedroom(s)": bedrooms,
        "Location": LOCATION_MAP[location_clean],
    }])

    prediction = model.predict(input_dataframe)
    if len(prediction) == 0:
        raise ValueError("The model did not return a prediction.")

    return float(prediction[0])
