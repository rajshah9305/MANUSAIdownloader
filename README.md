# Manus AI File Downloader Tool

A comprehensive solution for downloading and organizing all generated files from the Manus AI iOS mobile application.

## Overview

Due to iOS security restrictions and app sandboxing, this tool provides a guided approach to help users export all their generated files from the Manus AI iOS app. The tool consists of a web-based guide and a Python helper script for post-download processing.

## Components

### 1. Web-Based Guide (`src/App.jsx`)
An interactive React application that provides step-by-step instructions for:
- Opening the Manus AI iOS app
- Navigating to tasks and projects
- Requesting file archives from the AI
- Exporting files to cloud storage
- Accessing files on a computer

### 2. File Processor Script (`file_processor.py`)
A Python utility that helps organize downloaded files by:
- Extracting zip archives
- Categorizing files by type
- Creating organized directory structures
- Generating processing reports

## Quick Start

### Running the Web Guide

1. **Install dependencies:**
   ```bash
   cd manus-file-downloader
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   Navigate to `http://localhost:5173` to access the interactive guide.

### Using the File Processor

1. **Basic usage:**
   ```bash
   python file_processor.py path/to/manus_files.zip
   ```

2. **Specify output directory:**
   ```bash
   python file_processor.py manus_files.zip --output ./organized_files
   ```

3. **Verbose output:**
   ```bash
   python file_processor.py manus_files.zip --verbose
   ```

## Step-by-Step Process

### Step 1: Open Manus AI iOS App
- Locate and launch the Manus AI application on your iOS device
- Ensure you're logged into your account

### Step 2: Navigate to Your Task
- Browse your task history or current projects
- Select the specific task containing generated files
- Review the files that have been created by Manus AI

### Step 3: Request File Archive
- Ask Manus AI to create a zip archive: *"Create a zip file of all generated files for this task"*
- Alternative prompt: *"Export all my output files as a zip archive"*
- Wait for the AI to process and create the archive

### Step 4: Export to Cloud Storage
- Use the share/export button when the zip file is ready
- Choose your preferred cloud storage (iCloud Drive, Dropbox, Google Drive)
- Alternatively, save to the iOS Files app
- Confirm the upload is complete

### Step 5: Access on Computer
- Open your cloud storage service on your computer
- Download the zip file
- Use the file processor script to extract and organize files
- Review all generated content

## File Organization

The file processor automatically organizes files into categories:

- **Documents**: PDF, DOC, DOCX, TXT, MD, RTF
- **Images**: JPG, PNG, GIF, SVG, WebP
- **Videos**: MP4, AVI, MOV, WebM
- **Audio**: MP3, WAV, AAC, FLAC
- **Spreadsheets**: XLS, XLSX, CSV
- **Presentations**: PPT, PPTX
- **Code**: PY, JS, HTML, CSS, JSON, XML
- **Archives**: ZIP, RAR, 7Z, TAR
- **Other**: Files that don't fit other categories

## Features

### Web Guide Features
- **Interactive Progress Tracking**: Mark steps as complete and track progress
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Dark Mode Support**: Automatic theme switching
- **Clear Instructions**: Step-by-step guidance with detailed explanations
- **Important Limitations**: Clearly explains iOS restrictions and limitations

### File Processor Features
- **Automatic Extraction**: Safely extracts zip archives
- **Smart Organization**: Categorizes files by type and purpose
- **Duplicate Handling**: Automatically renames duplicate files
- **Detailed Reporting**: Generates JSON reports with processing statistics
- **Error Handling**: Gracefully handles errors and provides feedback
- **Cross-Platform**: Works on Windows, macOS, and Linux

## Limitations

### iOS Sandbox Restrictions
Due to iOS security restrictions, this tool cannot directly access files from the Manus AI app. The process requires manual interaction with the iOS app to export files.

### File Completeness
The completeness of exported files depends on Manus AI's implementation. Some files may not be included in the zip archive if they're not designed to be exportable.

### Alternative Methods
If the zip method doesn't work, try using individual file sharing options within the Manus AI app, or check for "Export" or "Download" buttons in the app's interface.

## Technical Requirements

### For Web Guide
- Node.js 16+ and npm/pnpm
- Modern web browser
- Internet connection for dependencies

### For File Processor
- Python 3.7+
- Standard library modules (no additional dependencies required)

## Development

### Project Structure
```
manus-file-downloader/
├── src/
│   ├── components/ui/     # Reusable UI components
│   ├── App.jsx           # Main application component
│   ├── App.css           # Styling and themes
│   └── main.jsx          # Application entry point
├── file_processor.py     # Python file processing utility
├── README.md            # This documentation
└── package.json         # Node.js dependencies
```

### Building for Production
```bash
npm run build
```

### Deployment
The web guide can be deployed to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3 + CloudFront

## Troubleshooting

### Common Issues

**Q: The zip file is empty or missing files**
A: Try asking Manus AI with different prompts, or use individual file sharing options.

**Q: Cannot extract the zip file**
A: Ensure the file downloaded completely and isn't corrupted. Try re-downloading.

**Q: File processor shows permission errors**
A: Make sure you have write permissions to the output directory.

**Q: Some files are not categorized correctly**
A: The processor uses file extensions for categorization. Files without extensions go to "other".

### Getting Help

For technical support with Manus AI itself, visit the official Manus AI documentation or support channels.

## License

This tool is provided as-is for educational and utility purposes. Please respect Manus AI's terms of service when using this tool.

## Contributing

Contributions are welcome! Please feel free to submit issues, feature requests, or pull requests to improve this tool.

---

**Note**: This tool provides guidance for exporting files from Manus AI iOS app. The effectiveness depends on the app's current implementation and export capabilities.
