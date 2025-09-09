import pandas as pd
import json
import os
from pathlib import Path

# Path to the Excel file - let's try different approaches
excel_file_paths = [
    r"C:\Users\gurup\AppData\Local\Packages\5319275A.WhatsAppDesktop_cv1g1gvanyjgm\TempState\94DC1C77053C9610E275F3AD5A751347\B`&B` Inventory_Master_List.xlsx",
    r"C:\Users\gurup\AppData\Local\Packages\5319275A.WhatsAppDesktop_cv1g1gvanyjgm\TempState\94DC1C77053C9610E275F3AD5A751347\B&B Inventory_Master_List.xlsx",
    "./Inventory_Master_List.xlsx",  # If copied to current directory
    "Inventory_Master_List.xlsx"     # If in current directory
]

def find_excel_file():
    """Try to find the Excel file in various locations"""
    for path in excel_file_paths:
        if os.path.exists(path):
            print(f"Found Excel file at: {path}")
            return path
    
    # If not found, list files in the temp directory
    temp_dir = r"C:\Users\gurup\AppData\Local\Packages\5319275A.WhatsAppDesktop_cv1g1gvanyjgm\TempState\94DC1C77053C9610E275F3AD5A751347"
    if os.path.exists(temp_dir):
        print(f"\nFiles in temp directory {temp_dir}:")
        try:
            for file in os.listdir(temp_dir):
                print(f"  {file}")
                if file.endswith('.xlsx'):
                    full_path = os.path.join(temp_dir, file)
                    print(f"Found Excel file: {full_path}")
                    return full_path
        except PermissionError:
            print("Permission denied accessing temp directory")
    
    # Check current directory
    print("\nFiles in current directory:")
    for file in os.listdir('.'):
        print(f"  {file}")
        if file.endswith('.xlsx'):
            print(f"Found Excel file in current directory: {file}")
            return file
    
    return None

def read_excel_sheets(file_path):
    """Read all sheets from the Excel file"""
    try:
        # Read all sheet names
        excel_file = pd.ExcelFile(file_path)
        sheet_names = excel_file.sheet_names
        print(f"Found {len(sheet_names)} sheets: {sheet_names}")
        
        # Read all sheets into a dictionary
        sheets_data = {}
        for sheet_name in sheet_names:
            print(f"\nReading sheet: {sheet_name}")
            df = pd.read_excel(file_path, sheet_name=sheet_name)
            print(f"Sheet '{sheet_name}' has {len(df)} rows and {len(df.columns)} columns")
            print(f"Columns: {list(df.columns)}")
            
            # Display first few rows to understand the data structure
            print(f"First 3 rows of {sheet_name}:")
            print(df.head(3).to_string())
            print("-" * 80)
            
            sheets_data[sheet_name] = df
        
        return sheets_data
    
    except FileNotFoundError:
        print(f"Error: File not found at {file_path}")
        return None
    except Exception as e:
        print(f"Error reading Excel file: {str(e)}")
        return None

def process_inventory_data(sheets_data):
    """Process the Excel data and convert to inventory format"""
    inventory_items = []
    
    # We'll need to examine the actual sheet structure first
    # This is a template that will be adjusted based on the actual data
    
    for sheet_name, df in sheets_data.items():
        print(f"\nProcessing sheet: {sheet_name}")
        
        # Clean the data - remove empty rows
        df_clean = df.dropna(how='all')
        
        # Convert each row to inventory item format
        for index, row in df_clean.iterrows():
            try:
                # This mapping will need to be adjusted based on actual column names
                # For now, let's create a generic structure
                item = {
                    "id": f"{sheet_name}_{index + 1}",
                    "name": str(row.iloc[0]) if pd.notna(row.iloc[0]) else f"Item_{index + 1}",
                    "category": sheet_name,  # Use sheet name as category
                    "description": str(row.iloc[1]) if len(row) > 1 and pd.notna(row.iloc[1]) else "",
                    "current_stock": int(float(row.iloc[2])) if len(row) > 2 and pd.notna(row.iloc[2]) and str(row.iloc[2]).replace('.', '').isdigit() else 0,
                    "unit_of_measure": str(row.iloc[3]) if len(row) > 3 and pd.notna(row.iloc[3]) else "pieces",
                    "current_unit_cost": float(row.iloc[4]) if len(row) > 4 and pd.notna(row.iloc[4]) and str(row.iloc[4]).replace('.', '').replace('-', '').isdigit() else 0.0,
                    "min_stock_level": max(1, int(int(float(row.iloc[2])) * 0.2)) if len(row) > 2 and pd.notna(row.iloc[2]) and str(row.iloc[2]).replace('.', '').isdigit() else 10,
                    "max_stock_level": int(int(float(row.iloc[2])) * 2) if len(row) > 2 and pd.notna(row.iloc[2]) and str(row.iloc[2]).replace('.', '').isdigit() else 100,
                    "location": str(row.iloc[5]) if len(row) > 5 and pd.notna(row.iloc[5]) else "Warehouse A",
                    "is_active": True,
                    "last_updated": "2024-01-15T10:30:00Z"
                }
                
                # Calculate derived fields
                item["moving_avg_unit_cost"] = item["current_unit_cost"] * 0.95  # Slightly lower than current
                item["total_cost"] = item["current_stock"] * item["current_unit_cost"]
                
                inventory_items.append(item)
                
            except Exception as e:
                print(f"Error processing row {index} in sheet {sheet_name}: {str(e)}")
                continue
    
    return inventory_items

def generate_typescript_data(inventory_items):
    """Generate TypeScript array format for the inventory data"""
    
    # Create the TypeScript array string
    ts_array = "const inventoryItems = [\n"
    
    for item in inventory_items:
        ts_array += "  {\n"
        for key, value in item.items():
            if isinstance(value, str):
                ts_array += f'    {key}: "{value}",\n'
            elif isinstance(value, bool):
                ts_array += f'    {key}: {str(value).lower()},\n'
            else:
                ts_array += f'    {key}: {value},\n'
        ts_array += "  },\n"
    
    ts_array += "];\n"
    
    return ts_array

def update_inventory_page(inventory_items):
    """Update the inventory page with real data"""
    
    # Path to the inventory page
    inventory_page_path = "app/(dashboard)/inventory/page.tsx"
    
    try:
        # Read the current file
        with open(inventory_page_path, 'r', encoding='utf-8') as file:
            content = file.read()
        
        # Generate the new inventory data
        new_data = generate_typescript_data(inventory_items)
        
        # Find and replace the mock data
        # Look for the inventoryItems array
        start_marker = "const inventoryItems = ["
        end_marker = "];"
        
        start_index = content.find(start_marker)
        if start_index != -1:
            # Find the end of the array
            bracket_count = 0
            end_index = start_index + len(start_marker)
            
            for i, char in enumerate(content[start_index + len(start_marker):]):
                if char == '[':
                    bracket_count += 1
                elif char == ']':
                    if bracket_count == 0:
                        end_index = start_index + len(start_marker) + i + 1
                        break
                    bracket_count -= 1
            
            # Replace the old data with new data
            new_content = content[:start_index] + new_data + content[end_index + 1:]
            
            # Write the updated content back
            with open(inventory_page_path, 'w', encoding='utf-8') as file:
                file.write(new_content)
            
            print(f"Successfully updated {inventory_page_path} with {len(inventory_items)} items")
            
        else:
            print("Could not find the inventoryItems array in the file")
            
    except Exception as e:
        print(f"Error updating inventory page: {str(e)}")

def main():
    print("Starting inventory data processing...")
    
    # Find the Excel file
    excel_file_path = find_excel_file()
    
    if excel_file_path is None:
        print("\nCould not find the Excel file. Please:")
        print("1. Copy the Excel file to the current directory, OR")
        print("2. Ensure the file path is correct")
        print("\nCurrent directory:", os.getcwd())
        return
    
    # Read Excel sheets
    sheets_data = read_excel_sheets(excel_file_path)
    
    if sheets_data is None:
        print("Failed to read Excel file. Exiting.")
        return
    
    # Process the data
    inventory_items = process_inventory_data(sheets_data)
    
    print(f"\nProcessed {len(inventory_items)} inventory items")
    
    # Save processed data to JSON for inspection
    with open("processed_inventory_data.json", "w", encoding='utf-8') as f:
        json.dump(inventory_items, f, indent=2, ensure_ascii=False)
    
    print("Saved processed data to 'processed_inventory_data.json'")
    
    # Update the inventory page
    update_inventory_page(inventory_items)
    
    # Print summary
    print("\n=== SUMMARY ===")
    print(f"Total items processed: {len(inventory_items)}")
    
    # Group by category (sheet name)
    categories = {}
    for item in inventory_items:
        category = item['category']
        if category not in categories:
            categories[category] = 0
        categories[category] += 1
    
    print("Items by category:")
    for category, count in categories.items():
        print(f"  {category}: {count} items")
    
    print("\nInventory data processing completed!")

if __name__ == "__main__":
    main()
