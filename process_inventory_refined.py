import pandas as pd
import json
import os
from pathlib import Path

def read_excel_sheets(file_path):
    """Read all sheets from the Excel file"""
    try:
        excel_file = pd.ExcelFile(file_path)
        sheet_names = excel_file.sheet_names
        print(f"Found {len(sheet_names)} sheets: {sheet_names}")
        
        sheets_data = {}
        for sheet_name in sheet_names:
            df = pd.read_excel(file_path, sheet_name=sheet_name)
            print(f"Sheet '{sheet_name}': {len(df)} rows, {len(df.columns)} columns")
            sheets_data[sheet_name] = df
        
        return sheets_data
    
    except Exception as e:
        print(f"Error reading Excel file: {str(e)}")
        return None

def process_inventory_sheet(df):
    """Process the main inventory sheet"""
    inventory_items = []
    
    for index, row in df.iterrows():
        if pd.notna(row['Item No']) and pd.notna(row['Product Name']):
            item = {
                "id": str(row['Item No']),
                "name": str(row['Product Name']),
                "category": str(row['Category']) if pd.notna(row['Category']) else "General",
                "description": f"{row['Product Name']} - {row['Category']}" if pd.notna(row['Category']) else str(row['Product Name']),
                "unit_of_measure": str(row['UOM']) if pd.notna(row['UOM']) else "Each",
                "vendor_id": str(row['Vendor #']) if pd.notna(row['Vendor #']) else None,
                "vendor_name": str(row['Vendor Name']) if pd.notna(row['Vendor Name']) else None,
                "current_stock": 0,  # Default stock - to be updated
                "min_stock_level": 10,  # Default minimum
                "max_stock_level": 100,  # Default maximum
                "current_unit_cost": 0.0,  # Default cost - to be updated
                "moving_avg_unit_cost": 0.0,
                "total_cost": 0.0,
                "location": "Warehouse A",  # Default location
                "is_active": True,
                "last_updated": "2024-01-15T10:30:00Z"
            }
            inventory_items.append(item)
    
    return inventory_items

def process_employees_sheet(df):
    """Process the employees sheet"""
    employees = []
    
    for index, row in df.iterrows():
        if pd.notna(row['Employee']) and pd.notna(row['Name']):
            employee = {
                "id": str(row['Employee']),
                "name": str(row['Name']),
                "position": str(row['Position']) if pd.notna(row['Position']) else "Employee",
                "notes": str(row['Notes:']) if pd.notna(row['Notes:']) else "",
                "is_active": True,
                "created_at": "2024-01-15T10:30:00Z"
            }
            employees.append(employee)
    
    return employees

def process_vendors_sheet(df):
    """Process the vendors sheet"""
    vendors = []
    
    for index, row in df.iterrows():
        if pd.notna(row['* Vendor Number']) and pd.notna(row['* Vendor Name']):
            vendor = {
                "id": str(row['* Vendor Number']),
                "name": str(row['* Vendor Name']),
                "address_line_1": str(row['Address Line 1']) if pd.notna(row['Address Line 1']) else "",
                "address_line_2": str(row['Address Line 2']) if pd.notna(row['Address Line 2']) else "",
                "city": str(row['City']) if pd.notna(row['City']) else "",
                "state": str(row['State']) if pd.notna(row['State']) else "",
                "zip_code": str(row['Zip Code']) if pd.notna(row['Zip Code']) else "",
                "country": str(row['Country']) if pd.notna(row['Country']) else "",
                "phone": str(row['Phone']) if pd.notna(row['Phone']) else "",
                "email": str(row['Email']) if pd.notna(row['Email']) else "",
                "contact_name": str(row['Contact Name']) if pd.notna(row['Contact Name']) else "",
                "credit_limit": float(row['Credit Limit']) if pd.notna(row['Credit Limit']) else 0.0,
                "is_active": True,
                "created_at": "2024-01-15T10:30:00Z"
            }
            vendors.append(vendor)
    
    return vendors

def process_projects_sheet(df):
    """Process the projects sheet"""
    projects = []
    
    for index, row in df.iterrows():
        if pd.notna(row['* Job Number']) and pd.notna(row['* Job Name']):
            project = {
                "id": str(row['* Job Number']),
                "name": str(row['* Job Name']),
                "original_contract": float(row['Original Contract ']) if pd.notna(row['Original Contract ']) else 0.0,
                "original_cost_estimate": float(row['Original Cost (Estimate)']) if pd.notna(row['Original Cost (Estimate)']) else 0.0,
                "retainage_percent": float(row['Retainage Percent']) if pd.notna(row['Retainage Percent']) else 0.0,
                "internal_contact": str(row['Internal Job Contact']) if pd.notna(row['Internal Job Contact']) else "",
                "address_line_1": str(row['Address Line 1']) if pd.notna(row['Address Line 1']) else "",
                "city": str(row['City']) if pd.notna(row['City']) else "",
                "state": str(row['State']) if pd.notna(row['State']) else "",
                "zip_code": str(row['Zip Code']) if pd.notna(row['Zip Code']) else "",
                "customer_contact": str(row['Customer Contact']) if pd.notna(row['Customer Contact']) else "",
                "customer_id": str(row['Customer ID Code ']) if pd.notna(row['Customer ID Code ']) else "",
                "status": "in-progress",  # Default status
                "created_at": "2024-01-15T10:30:00Z"
            }
            projects.append(project)
    
    return projects

def process_customers_sheet(df):
    """Process the customers sheet"""
    customers = []
    
    for index, row in df.iterrows():
        if pd.notna(row['* Customer Number']) and pd.notna(row['* Customer Name']):
            customer = {
                "id": str(row['* Customer Number']),
                "name": str(row['* Customer Name']),
                "sort_name": str(row['*Sort Name']) if pd.notna(row['*Sort Name']) else "",
                "address_line_1": str(row['Address Line 1']) if pd.notna(row['Address Line 1']) else "",
                "address_line_2": str(row['Address Line 2']) if pd.notna(row['Address Line 2']) else "",
                "city": str(row['City']) if pd.notna(row['City']) else "",
                "state": str(row['State']) if pd.notna(row['State']) else "",
                "zip_code": str(row['Zip Code']) if pd.notna(row['Zip Code']) else "",
                "contact": str(row['Contact']) if pd.notna(row['Contact']) else "",
                "phone": str(row['Phone']) if pd.notna(row['Phone']) else "",
                "fax": str(row['Fax']) if pd.notna(row['Fax']) else "",
                "email": str(row['Email']) if pd.notna(row['Email']) else "",
                "is_active": True,
                "created_at": "2024-01-15T10:30:00Z"
            }
            customers.append(customer)
    
    return customers

def generate_typescript_inventory_data(inventory_items):
    """Generate TypeScript array format for the inventory data"""
    ts_array = "// Mock data - will be replaced with real Supabase queries\nconst inventoryItems = [\n"
    
    for item in inventory_items:
        ts_array += "  {\n"
        for key, value in item.items():
            if isinstance(value, str):
                # Escape quotes in strings
                escaped_value = value.replace('"', '\\"')
                ts_array += f'    {key}: "{escaped_value}",\n'
            elif isinstance(value, bool):
                ts_array += f'    {key}: {str(value).lower()},\n'
            elif value is None:
                ts_array += f'    {key}: null,\n'
            else:
                ts_array += f'    {key}: {value},\n'
        ts_array += "  },\n"
    
    ts_array += "];\n"
    return ts_array

def update_inventory_page(inventory_items):
    """Update the inventory page with real data"""
    inventory_page_path = "app/(dashboard)/inventory/page.tsx"
    
    try:
        with open(inventory_page_path, 'r', encoding='utf-8') as file:
            content = file.read()
        
        # Generate the new inventory data
        new_data = generate_typescript_inventory_data(inventory_items)
        
        # Find and replace the mock data
        start_marker = "// Mock data - will be replaced with real Supabase queries\nconst inventoryItems = ["
        if start_marker not in content:
            start_marker = "const inventoryItems = ["
        
        start_index = content.find(start_marker)
        if start_index != -1:
            # Find the closing bracket
            bracket_count = 0
            i = start_index + len(start_marker)
            while i < len(content):
                if content[i] == '[':
                    bracket_count += 1
                elif content[i] == ']':
                    if bracket_count == 0:
                        end_index = i + 1
                        # Skip to the semicolon if present
                        if i + 1 < len(content) and content[i + 1] == ';':
                            end_index = i + 2
                        break
                    bracket_count -= 1
                i += 1
            
            # Replace the old data with new data
            new_content = content[:start_index] + new_data + content[end_index:]
            
            with open(inventory_page_path, 'w', encoding='utf-8') as file:
                file.write(new_content)
            
            print(f"Successfully updated {inventory_page_path} with {len(inventory_items)} items")
            
        else:
            print("Could not find the inventoryItems array in the file")
            
    except Exception as e:
        print(f"Error updating inventory page: {str(e)}")

def create_data_files(processed_data):
    """Create separate JSON files for each data type"""
    
    # Create a data directory
    data_dir = "data"
    os.makedirs(data_dir, exist_ok=True)
    
    for sheet_name, data in processed_data.items():
        if data:  # Only create files for non-empty data
            filename = f"{data_dir}/{sheet_name.lower()}_data.json"
            with open(filename, 'w', encoding='utf-8') as f:
                json.dump(data, f, indent=2, ensure_ascii=False)
            print(f"Created {filename} with {len(data)} records")

def main():
    print("Starting refined inventory data processing...")
    
    # Find Excel file
    excel_file = "Inventory_Master_List.xlsx"
    if not os.path.exists(excel_file):
        print(f"Excel file '{excel_file}' not found in current directory")
        return
    
    # Read Excel sheets
    sheets_data = read_excel_sheets(excel_file)
    if sheets_data is None:
        return
    
    # Process each sheet
    processed_data = {}
    
    if 'Inventory' in sheets_data:
        processed_data['inventory'] = process_inventory_sheet(sheets_data['Inventory'])
        print(f"Processed {len(processed_data['inventory'])} inventory items")
    
    if 'Employees' in sheets_data:
        processed_data['employees'] = process_employees_sheet(sheets_data['Employees'])
        print(f"Processed {len(processed_data['employees'])} employees")
    
    if 'Vendor' in sheets_data:
        processed_data['vendors'] = process_vendors_sheet(sheets_data['Vendor'])
        print(f"Processed {len(processed_data['vendors'])} vendors")
    
    if 'Projects' in sheets_data:
        processed_data['projects'] = process_projects_sheet(sheets_data['Projects'])
        print(f"Processed {len(processed_data['projects'])} projects")
    
    if 'Customer' in sheets_data:
        processed_data['customers'] = process_customers_sheet(sheets_data['Customer'])
        print(f"Processed {len(processed_data['customers'])} customers")
    
    # Create data files
    create_data_files(processed_data)
    
    # Update inventory page with real inventory data
    if 'inventory' in processed_data:
        update_inventory_page(processed_data['inventory'])
    
    # Print summary
    print("\n=== SUMMARY ===")
    for sheet_name, data in processed_data.items():
        print(f"{sheet_name.capitalize()}: {len(data)} records")
    
    # Print inventory categories
    if 'inventory' in processed_data:
        categories = {}
        for item in processed_data['inventory']:
            category = item['category']
            if category not in categories:
                categories[category] = 0
            categories[category] += 1
        
        print("\nInventory by category:")
        for category, count in categories.items():
            print(f"  {category}: {count} items")
    
    print("\nRefined inventory data processing completed!")
    print("Created JSON data files in 'data/' directory")
    print("Updated inventory page with actual product data")

if __name__ == "__main__":
    main()
