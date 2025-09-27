#!/usr/bin/env python3
"""
Manus AI File Processor
A helper script to process and organize downloaded files from Manus AI iOS app.
"""

import os
import zipfile
import shutil
import argparse
import json
from pathlib import Path
from datetime import datetime
from typing import Dict, List, Tuple

class ManusFileProcessor:
    """Process and organize files downloaded from Manus AI iOS app."""
    
    def __init__(self, zip_path: str, output_dir: str = None):
        """
        Initialize the file processor.
        
        Args:
            zip_path: Path to the downloaded zip file from Manus AI
            output_dir: Directory to extract and organize files (default: same as zip location)
        """
        self.zip_path = Path(zip_path)
        self.output_dir = Path(output_dir) if output_dir else self.zip_path.parent / f"manus_files_{datetime.now().strftime('%Y%m%d_%H%M%S')}"
        self.file_stats = {
            'total_files': 0,
            'file_types': {},
            'organized_files': {},
            'errors': []
        }
    
    def extract_zip(self) -> bool:
        """
        Extract the zip file to the output directory.
        
        Returns:
            bool: True if extraction successful, False otherwise
        """
        try:
            print(f"Extracting {self.zip_path} to {self.output_dir}")
            
            # Create output directory if it doesn't exist
            self.output_dir.mkdir(parents=True, exist_ok=True)
            
            with zipfile.ZipFile(self.zip_path, 'r') as zip_ref:
                zip_ref.extractall(self.output_dir)
            
            print(f"✓ Successfully extracted to {self.output_dir}")
            return True
            
        except zipfile.BadZipFile:
            error_msg = f"Error: {self.zip_path} is not a valid zip file"
            print(error_msg)
            self.file_stats['errors'].append(error_msg)
            return False
        except Exception as e:
            error_msg = f"Error extracting zip file: {str(e)}"
            print(error_msg)
            self.file_stats['errors'].append(error_msg)
            return False
    
    def organize_files(self) -> None:
        """Organize extracted files by type into subdirectories."""
        print("Organizing files by type...")
        
        # Define file type categories
        file_categories = {
            'documents': ['.pdf', '.doc', '.docx', '.txt', '.md', '.rtf'],
            'images': ['.jpg', '.jpeg', '.png', '.gif', '.bmp', '.svg', '.webp'],
            'videos': ['.mp4', '.avi', '.mov', '.wmv', '.flv', '.webm'],
            'audio': ['.mp3', '.wav', '.aac', '.flac', '.ogg'],
            'spreadsheets': ['.xls', '.xlsx', '.csv'],
            'presentations': ['.ppt', '.pptx'],
            'code': ['.py', '.js', '.html', '.css', '.json', '.xml', '.yaml', '.yml'],
            'archives': ['.zip', '.rar', '.7z', '.tar', '.gz'],
            'other': []
        }
        
        # Walk through all extracted files
        for root, dirs, files in os.walk(self.output_dir):
            for file in files:
                file_path = Path(root) / file
                file_ext = file_path.suffix.lower()
                
                # Skip if it's the original zip file
                if file_path == self.zip_path:
                    continue
                
                self.file_stats['total_files'] += 1
                
                # Count file types
                if file_ext in self.file_stats['file_types']:
                    self.file_stats['file_types'][file_ext] += 1
                else:
                    self.file_stats['file_types'][file_ext] = 1
                
                # Determine category
                category = 'other'
                for cat, extensions in file_categories.items():
                    if file_ext in extensions:
                        category = cat
                        break
                
                # Create category directory
                category_dir = self.output_dir / category
                category_dir.mkdir(exist_ok=True)
                
                # Move file to category directory
                try:
                    new_path = category_dir / file
                    # Handle duplicate filenames
                    counter = 1
                    while new_path.exists():
                        name_parts = file.rsplit('.', 1)
                        if len(name_parts) == 2:
                            new_name = f"{name_parts[0]}_{counter}.{name_parts[1]}"
                        else:
                            new_name = f"{file}_{counter}"
                        new_path = category_dir / new_name
                        counter += 1
                    
                    shutil.move(str(file_path), str(new_path))
                    
                    # Track organized files
                    if category not in self.file_stats['organized_files']:
                        self.file_stats['organized_files'][category] = []
                    self.file_stats['organized_files'][category].append(str(new_path.name))
                    
                except Exception as e:
                    error_msg = f"Error moving {file}: {str(e)}"
                    print(f"⚠ {error_msg}")
                    self.file_stats['errors'].append(error_msg)
        
        print("✓ File organization complete")
    
    def generate_report(self) -> None:
        """Generate a summary report of processed files."""
        report_path = self.output_dir / "processing_report.json"
        
        # Create detailed report
        report = {
            'processing_date': datetime.now().isoformat(),
            'source_zip': str(self.zip_path),
            'output_directory': str(self.output_dir),
            'statistics': self.file_stats,
            'summary': {
                'total_files_processed': self.file_stats['total_files'],
                'categories_created': len(self.file_stats['organized_files']),
                'errors_encountered': len(self.file_stats['errors'])
            }
        }
        
        # Save JSON report
        with open(report_path, 'w') as f:
            json.dump(report, f, indent=2)
        
        # Print summary to console
        print("\n" + "="*50)
        print("PROCESSING SUMMARY")
        print("="*50)
        print(f"Source: {self.zip_path}")
        print(f"Output: {self.output_dir}")
        print(f"Total files processed: {self.file_stats['total_files']}")
        print(f"Categories created: {len(self.file_stats['organized_files'])}")
        
        if self.file_stats['organized_files']:
            print("\nFiles by category:")
            for category, files in self.file_stats['organized_files'].items():
                print(f"  {category}: {len(files)} files")
        
        if self.file_stats['file_types']:
            print("\nFile types found:")
            for ext, count in sorted(self.file_stats['file_types'].items()):
                print(f"  {ext or '(no extension)'}: {count}")
        
        if self.file_stats['errors']:
            print(f"\n⚠ Errors encountered: {len(self.file_stats['errors'])}")
            for error in self.file_stats['errors']:
                print(f"  - {error}")
        
        print(f"\nDetailed report saved to: {report_path}")
        print("="*50)
    
    def process(self) -> bool:
        """
        Run the complete file processing workflow.
        
        Returns:
            bool: True if processing completed successfully
        """
        print("Starting Manus AI file processing...")
        
        # Check if zip file exists
        if not self.zip_path.exists():
            print(f"Error: Zip file not found: {self.zip_path}")
            return False
        
        # Extract zip file
        if not self.extract_zip():
            return False
        
        # Organize files
        self.organize_files()
        
        # Generate report
        self.generate_report()
        
        print("✓ Processing complete!")
        return True

def main():
    """Main function to run the file processor from command line."""
    parser = argparse.ArgumentParser(
        description="Process and organize files downloaded from Manus AI iOS app",
        formatter_class=argparse.RawDescriptionHelpFormatter,
        epilog="""
Examples:
  python file_processor.py manus_files.zip
  python file_processor.py manus_files.zip --output /path/to/organized_files
  python file_processor.py manus_files.zip --output ./organized --verbose
        """
    )
    
    parser.add_argument(
        'zip_file',
        help='Path to the zip file downloaded from Manus AI'
    )
    
    parser.add_argument(
        '--output', '-o',
        help='Output directory for organized files (default: auto-generated)'
    )
    
    parser.add_argument(
        '--verbose', '-v',
        action='store_true',
        help='Enable verbose output'
    )
    
    args = parser.parse_args()
    
    # Create processor and run
    processor = ManusFileProcessor(args.zip_file, args.output)
    success = processor.process()
    
    return 0 if success else 1

if __name__ == "__main__":
    exit(main())
