from flask import Flask,request, jsonify
from flask_restful import Api, Resource
from urllib.parse import quote_plus
import os
from datetime import datetime
from pymongo import MongoClient
from flask_cors import CORS



# ===== MongoDB Connection =====
username = quote_plus("testerautomation789")
password = quote_plus("DjoW2Ovj7ynGT1u1")
uri = f"mongodb+srv://{username}:{password}@nexagate.apri7.mongodb.net/?retryWrites=true&w=majority&appName=nexagate"


client = MongoClient(uri)
db = client.handoverDB # Database name
handover_collection = db["handovers"] # Collection name

# ====== Helper functions ======
def save_handover(handover_id: str, data: dict):
    data["_id"] = handover_id
    handover_collection.replace_one({"_id": handover_id}, data, upsert=True)
    return True

def get_handover(handover_id: str):
    return handover_collection.find_one({"_id": handover_id})

def get_history():
    cursor = handover_collection.find({})
    history = []
    for doc in cursor:
        history.append({
            "handoverId": doc["_id"],
            "date": doc.get("date"),
            "shift": doc.get("shift"),
            "updatedBy": doc.get("updatedBy")
        })
    return history

# ===== Flask App =====
app = Flask(__name__)
CORS(app)  # Enable CORS for all routes
api = Api(app)

# ===== Resources =====
class Handover(Resource):
    def post(self):
        payload = request.get_json()
        handover_id = f"{payload['date']}_{payload['shift'].lower()}"
        payload["createdAt"] = datetime.utcnow().isoformat()
        payload["updatedAt"] = datetime.utcnow().isoformat()
        save_handover(handover_id, payload)
        return jsonify({"message": "Handover saved successfully", "handoverId": handover_id})

    def get(self):
        date = request.args.get("date")
        shift = request.args.get("shift")
        handover_id = f"{date}_{shift.lower()}"
        result = get_handover(handover_id)
        if not result:
            return jsonify({"error": "Handover not found"}), 404
        result.pop("_id", None)  # Remove ObjectId if needed
        return jsonify({"handoverId": handover_id, **result})


class History(Resource):
    def get(self):
        return jsonify(get_history())

class HandoverDetails(Resource):
    def post(self):
        try:
            payload = request.get_json()

            # Some values you may want to auto-set from system
            payload["status"] = "success"  # override whatever UI sends
            payload["lastUpdated"] = datetime.utcnow().isoformat()

            # If you want to auto-generate a handover_id
            #handover_id = f"{payload['handoverdetails'].get('uid', 'unknown')}_{payload['handoverdetails'].get('shiftname', 'unknown')}"
            #payload["_id"] = handover_id

            # Save to MongoDB
            result = handover_collection.insert_one(payload)
            inserted_id = str(result.inserted_id) 

            return {
                "message": "Handover details saved successfully",
                "handoverId": inserted_id
            },201

        except Exception as e:
            return ({"error": str(e)}), 400


# ===== Register Routes =====
api.add_resource(Handover, "/handover")
api.add_resource(History, "/handover/history")
api.add_resource(HandoverDetails, "/handover/details")
