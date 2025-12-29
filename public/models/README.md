# Emotion-Aware Virtual Tutor Models Setup

The face-api.js models are required for emotion detection. Follow these steps:

## Download Models

1. Visit: https://github.com/justadudewhohacks/face-api.js-models
2. Download the following model folders:
   - `tiny_face_detector`
   - `face_landmark_68`
   - `face_recognition`
   - `face_expression`

3. Place all model files in the `public/models/` directory

## Alternative: Automatic Download

You can also download the models automatically using:

```bash
cd public/models
curl -L https://github.com/justadudewhohacks/face-api.js-models/raw/master/tiny_face_detector_model-weights_manifest.json -o tiny_face_detector_model-weights_manifest.json
curl -L https://github.com/justadudewhohacks/face-api.js-models/raw/master/tiny_face_detector_model-shard1 -o tiny_face_detector_model-shard1
# Continue for other models...
```

Or use the provided setup script after installation.

## Model Files Structure

Your `public/models/` directory should contain:
- tiny_face_detector_model-*
- face_landmark_68_model-*
- face_recognition_model-*
- face_expression_model-*

The application will automatically load these models when started.
