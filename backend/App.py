from flask import Flask, jsonify, request
import requests
from flask_cors import CORS
import os

app = Flask(__name__)
CORS(app)

API_KEY = "6a4f76f37d2e4f5c82f03457ada158ff"
BASE_URL = "https://api.spoonacular.com/recipes"

@app.route("/api/recipes", methods=["GET"])
def get_recipes():
    query = request.args.get("query", "cake")
    number = request.args.get("number", 12)

    url = f"{BASE_URL}/complexSearch"
    params = {
        "apiKey": API_KEY,
        "query": query,
        "number": number,
    }

    response = requests.get(url, params=params)

    if response.status_code != 200:
        return jsonify({
            "error": "Failed to fetch recipes",
            "status_code": response.status_code,
            "message": response.text
        }), 500

    data = response.json()
    recipes = [
        {
            "id": r.get("id"),
            "title": r.get("title"),
            "image": r.get("image"),
        }
        for r in data.get("results", [])
    ]

    return jsonify(recipes)


# ✅ NEW ROUTE: Recipe details with servings scaling
@app.route("/api/recipe/<int:recipe_id>", methods=["GET"])
def get_recipe_details(recipe_id):
    servings_requested = request.args.get("servings", type=int)

    # Get recipe info (includes ingredients + servings)
    info_url = f"{BASE_URL}/{recipe_id}/information"
    params = {"apiKey": API_KEY, "includeNutrition": False}
    info_res = requests.get(info_url, params=params)

    if info_res.status_code != 200:
        return jsonify({"error": "Failed to fetch recipe info"}), 500

    info_data = info_res.json()
    original_servings = info_data.get("servings", 1)

    # Scale ingredients if user requested different servings
    scale_factor = 1
    if servings_requested and servings_requested > 0:
        scale_factor = servings_requested / original_servings

    ingredients = [
        {
            "name": ing.get("name"),
            "amount": round(ing.get("amount", 0) * scale_factor, 2),
            "unit": ing.get("unit")
        }
        for ing in info_data.get("extendedIngredients", [])
    ]

    # Get step-by-step instructions
    instr_url = f"{BASE_URL}/{recipe_id}/analyzedInstructions"
    instr_res = requests.get(instr_url, params={"apiKey": API_KEY})
    instructions = []
    if instr_res.status_code == 200:
        instr_data = instr_res.json()
        if instr_data and len(instr_data) > 0:
            steps = instr_data[0].get("steps", [])
            instructions = [step.get("step") for step in steps]

    recipe_details = {
        "id": recipe_id,
        "title": info_data.get("title"),
        "image": info_data.get("image"),
        "originalServings": original_servings,
        "requestedServings": servings_requested or original_servings,
        "ingredients": ingredients,
        "instructions": instructions
    }

    return jsonify(recipe_details)

OPENAI_API_KEY = os.getenv("OPENAI_API_KEY")  # safer way (set in env variable)

@app.route("/api/chat", methods=["POST"])
def chat_with_ai():
    data = request.json
    user_message = data.get("message", "")

    if not user_message:
        return jsonify({"error": "No message provided"}), 400

    headers = {
        "Authorization": f"Bearer {OPENAI_API_KEY}",
        "Content-Type": "application/json",
    }
    payload = {
        "model": "gpt-4o-mini",  # lightweight chat model
        "messages": [
            {"role": "system", "content": "You are a helpful cooking assistant. Answer recipe questions clearly."},
            {"role": "user", "content": user_message},
        ],
    }

    response = requests.post(
        "https://api.openai.com/v1/chat/completions",
        headers=headers,
        json=payload,
    )

    if response.status_code != 200:
        return jsonify({"error": "Failed to connect AI", "details": response.text}), 500

    ai_reply = response.json()["choices"][0]["message"]["content"]

    return jsonify({"reply": ai_reply})

if __name__ == "__main__":
    app.run(debug=True)
