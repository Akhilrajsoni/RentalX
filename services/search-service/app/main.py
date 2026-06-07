from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import List, Optional

app = FastAPI(
    title="RentalX AI & Search Service",
    description="Vector search, recommendation engine, and media verification service for RentalX",
    version="1.0.0"
)

class SearchQuery(BaseModel):
    query: str
    category: Optional[str] = None
    limit: Optional[int] = 10

class HashComparisonRequest(BaseModel):
    hash1: str
    hash2: str
    threshold: Optional[int] = 10

@app.get("/")
def read_root():
    return {
        "status": "online",
        "service": "RentalX AI & Search Engine",
        "supported_features": [
            "vector_search",
            "cross_recommendation",
            "perceptual_hash_verification"
        ]
    }

@app.post("/search/vector")
def vector_search(request: SearchQuery):
    # Mocking semantic vector search retrieval
    # In production, this maps request.query to a transformer model embedding
    # and queries pgvector/Elasticsearch.
    return {
        "query": request.query,
        "results": [
            {
                "asset_id": "8fa8d1b2-1321-4f99-87a3-cb20c6a58392",
                "title": "Production DSLR Camera Rig (Near Office)",
                "category": request.category or "Tech",
                "similarity_score": 0.892,
                "cost_per_day": 1800.0,
                "location": "Near Workspace Area"
            },
            {
                "asset_id": "7ca8d1b2-4321-4f99-87a3-cb20c6a58393",
                "title": "Cinematic Camera Stabilizer Lens Kit",
                "category": request.category or "Tech",
                "similarity_score": 0.814,
                "cost_per_day": 450.0,
                "location": "Near Workspace Area"
            }
        ]
    }

@app.post("/forensics/hash-compare")
def compare_hashes(request: HashComparisonRequest):
    # Mocking Hamming distance calculation for perceptual hashes
    # Distance = sum(h1_i ^ h2_i)
    # In production, it converts hex string hashes to binary arrays and calculates distance.
    try:
        val1 = int(request.hash1, 16)
        val2 = int(request.hash2, 16)
        xor_result = val1 ^ val2
        distance = bin(xor_result).count('1')
        
        is_fraud = distance < request.threshold
        return {
            "hamming_distance": distance,
            "threshold_used": request.threshold,
            "is_duplicate_potential": is_fraud,
            "status": "FLAGGED_FOR_REVIEW" if is_fraud else "VERIFIED_UNIQUE"
        }
    except ValueError:
        raise HTTPException(status_code=400, detail="Invalid hexadecimal perceptual hash values provided.")

@app.get("/recommend/{user_id}")
def get_recommendations(user_id: str, limit: Optional[int] = 5):
    # Mocking cross-vertical neural recommendations
    return {
        "user_id": user_id,
        "recommendations": [
            {
                "asset_id": "4da8d1b2-3221-4f99-87a3-cb20c6a58395",
                "title": "Ergonomic Office Chair",
                "category": "Utility",
                "affinity_score": 0.94
            },
            {
                "asset_id": "3ea8d1b2-2221-4f99-87a3-cb20c6a58396",
                "title": "Ultra-Wide Developer Monitor 34\"",
                "category": "Tech",
                "affinity_score": 0.88
            }
        ]
    }
