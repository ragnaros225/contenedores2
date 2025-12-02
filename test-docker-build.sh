#!/bin/bash

echo "========================================"
echo "  Landing Page Generator - Build Test"
echo "========================================"
echo ""

echo "[1/3] Building Docker image..."
docker build -t landing-page-generator:test .

if [ $? -ne 0 ]; then
    echo ""
    echo "[ERROR] Docker build failed!"
    echo "Please check the error messages above."
    exit 1
fi

echo ""
echo "[2/3] Docker image built successfully!"
echo ""
echo "[3/3] Image details:"
docker images landing-page-generator:test

echo ""
echo "========================================"
echo "  Build completed successfully!"
echo "========================================"
echo ""
echo "To run the container, use:"
echo "  docker run -p 3000:3000 -e OPENAI_API_KEY=your-key landing-page-generator:test"
echo ""
