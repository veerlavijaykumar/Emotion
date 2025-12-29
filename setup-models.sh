#!/bin/bash

echo "📦 Downloading face-api.js models..."

cd public/models

BASE_URL="https://github.com/justadudewhohacks/face-api.js-models/raw/master"

# Tiny Face Detector
echo "⬇️  Downloading Tiny Face Detector..."
curl -L "$BASE_URL/tiny_face_detector/tiny_face_detector_model-weights_manifest.json" -o tiny_face_detector_model-weights_manifest.json
curl -L "$BASE_URL/tiny_face_detector/tiny_face_detector_model-shard1" -o tiny_face_detector_model-shard1

# Face Landmark 68  
echo "⬇️  Downloading Face Landmark 68..."
curl -L "$BASE_URL/face_landmark_68/face_landmark_68_model-weights_manifest.json" -o face_landmark_68_model-weights_manifest.json
curl -L "$BASE_URL/face_landmark_68/face_landmark_68_model-shard1" -o face_landmark_68_model-shard1

# Face Recognition
echo "⬇️  Downloading Face Recognition..."
curl -L "$BASE_URL/face_recognition/face_recognition_model-weights_manifest.json" -o face_recognition_model-weights_manifest.json
curl -L "$BASE_URL/face_recognition/face_recognition_model-shard1" -o face_recognition_model-shard1
curl -L "$BASE_URL/face_recognition/face_recognition_model-shard2" -o face_recognition_model-shard2

# Face Expression
echo "⬇️  Downloading Face Expression..."
curl -L "$BASE_URL/face_expression/face_expression_model-weights_manifest.json" -o face_expression_model-weights_manifest.json
curl -L "$BASE_URL/face_expression/face_expression_model-shard1" -o face_expression_model-shard1

echo "✅ All models downloaded successfully!"
echo "🚀 You can now start the application."
