#!/bin/bash

# Build script for deployment
echo "Building application for deployment..."

# Run the standard build process
npm run build

# Copy the public directory to where the server expects it
echo "Copying build files to server/public..."
rm -rf server/public
cp -r dist/public server/

echo "Build completed successfully!"
echo "Files are ready for deployment at server/public/"