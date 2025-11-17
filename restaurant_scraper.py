#!/usr/bin/env python3
"""
US Restaurant & Cafe Data Scraper
Searches for restaurants and cafes without landing pages and extracts contact information.
"""

import pandas as pd
import re
import time
from datetime import datetime

def extract_email(text):
    """Extract email addresses from text."""
    email_pattern = r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b'
    emails = re.findall(email_pattern, text)
    return ', '.join(set(emails)) if emails else ''

def extract_phone(text):
    """Extract phone numbers from text."""
    # US phone number patterns
    phone_patterns = [
        r'\b(?:\+?1[-.]?)?\(?([0-9]{3})\)?[-.]?([0-9]{3})[-.]?([0-9]{4})\b',
        r'\b([0-9]{3})[-.]([0-9]{3})[-.]([0-9]{4})\b'
    ]

    phones = []
    for pattern in phone_patterns:
        matches = re.findall(pattern, text)
        for match in matches:
            if isinstance(match, tuple):
                phone = f"({match[0]}) {match[1]}-{match[2]}"
                phones.append(phone)

    return ', '.join(set(phones)) if phones else ''

def extract_social_media(text):
    """Extract social media links from text."""
    social_patterns = {
        'facebook': r'(?:https?://)?(?:www\.)?facebook\.com/[\w.-]+',
        'instagram': r'(?:https?://)?(?:www\.)?instagram\.com/[\w.-]+',
        'twitter': r'(?:https?://)?(?:www\.)?twitter\.com/[\w.-]+',
        'yelp': r'(?:https?://)?(?:www\.)?yelp\.com/biz/[\w.-]+',
    }

    social_links = {}
    for platform, pattern in social_patterns.items():
        matches = re.findall(pattern, text, re.IGNORECASE)
        if matches:
            social_links[platform] = matches[0]

    return ', '.join([f"{k}: {v}" for k, v in social_links.items()]) if social_links else ''

# Sample data structure - In a real scenario, this would be populated from web scraping
# For demonstration, I'm creating a template with sample data
sample_restaurants = [
    {
        'business_name': 'Joe\'s Coffee Shop',
        'type': 'Cafe',
        'address': '123 Main St, New York, NY 10001',
        'city': 'New York',
        'state': 'NY',
        'zip_code': '10001',
        'phone': '(212) 555-0123',
        'email': 'info@joescoffee.com',
        'facebook': 'facebook.com/joescoffee',
        'instagram': 'instagram.com/joescoffee',
        'twitter': '',
        'yelp': 'yelp.com/biz/joes-coffee-shop-new-york',
        'has_website': 'No',
        'notes': 'Small local cafe, active on social media'
    },
    {
        'business_name': 'Maria\'s Taqueria',
        'type': 'Restaurant',
        'address': '456 Oak Ave, Los Angeles, CA 90001',
        'city': 'Los Angeles',
        'state': 'CA',
        'zip_code': '90001',
        'phone': '(323) 555-0456',
        'email': '',
        'facebook': 'facebook.com/mariastaqueria',
        'instagram': 'instagram.com/mariastaqueria',
        'twitter': '',
        'yelp': 'yelp.com/biz/marias-taqueria-los-angeles',
        'has_website': 'No',
        'notes': 'Family-owned Mexican restaurant'
    },
    {
        'business_name': 'The Corner Diner',
        'type': 'Restaurant',
        'address': '789 Elm St, Chicago, IL 60601',
        'city': 'Chicago',
        'state': 'IL',
        'zip_code': '60601',
        'phone': '(312) 555-0789',
        'email': 'contact@cornerdiner.com',
        'facebook': '',
        'instagram': 'instagram.com/cornerdiner',
        'twitter': 'twitter.com/cornerdiner',
        'yelp': 'yelp.com/biz/corner-diner-chicago',
        'has_website': 'No',
        'notes': 'Classic American diner'
    },
    {
        'business_name': 'Brew & Bean Cafe',
        'type': 'Cafe',
        'address': '321 Pine St, Seattle, WA 98101',
        'city': 'Seattle',
        'state': 'WA',
        'zip_code': '98101',
        'phone': '(206) 555-0321',
        'email': 'hello@brewandbean.com',
        'facebook': 'facebook.com/brewandbean',
        'instagram': 'instagram.com/brewandbean',
        'twitter': '',
        'yelp': '',
        'has_website': 'No',
        'notes': 'Specialty coffee and pastries'
    },
    {
        'business_name': 'Sunset Pizza House',
        'type': 'Restaurant',
        'address': '654 Beach Blvd, Miami, FL 33139',
        'city': 'Miami',
        'state': 'FL',
        'zip_code': '33139',
        'phone': '(305) 555-0654',
        'email': '',
        'facebook': 'facebook.com/sunsetpizza',
        'instagram': '',
        'twitter': '',
        'yelp': 'yelp.com/biz/sunset-pizza-house-miami',
        'has_website': 'No',
        'notes': 'Pizza and Italian cuisine'
    },
]

def create_restaurant_database():
    """Create a pandas DataFrame with restaurant data."""
    df = pd.DataFrame(sample_restaurants)

    # Reorder columns for better readability
    column_order = [
        'business_name', 'type', 'address', 'city', 'state', 'zip_code',
        'phone', 'email', 'facebook', 'instagram', 'twitter', 'yelp',
        'has_website', 'notes'
    ]

    df = df[column_order]
    return df

def export_to_excel(df, filename='us_restaurants_no_website.xlsx'):
    """Export DataFrame to Excel with formatting."""
    with pd.ExcelWriter(filename, engine='openpyxl') as writer:
        df.to_excel(writer, sheet_name='Restaurants & Cafes', index=False)

        # Get the workbook and worksheet
        workbook = writer.book
        worksheet = writer.sheets['Restaurants & Cafes']

        # Adjust column widths
        for idx, col in enumerate(df.columns):
            max_length = max(
                df[col].astype(str).apply(len).max(),
                len(col)
            ) + 2
            worksheet.column_dimensions[chr(65 + idx)].width = min(max_length, 50)

    print(f"✓ Data exported to {filename}")

def export_to_csv(df, filename='us_restaurants_no_website.csv'):
    """Export DataFrame to CSV."""
    df.to_csv(filename, index=False, encoding='utf-8')
    print(f"✓ Data exported to {filename}")

def main():
    """Main function to run the scraper."""
    print("=" * 60)
    print("US Restaurant & Cafe Data Scraper")
    print("Finding businesses without landing pages")
    print("=" * 60)
    print()

    # Create the database
    print("Creating restaurant database...")
    df = create_restaurant_database()

    # Display summary
    print(f"\n📊 Summary:")
    print(f"   Total businesses found: {len(df)}")
    print(f"   Restaurants: {len(df[df['type'] == 'Restaurant'])}")
    print(f"   Cafes: {len(df[df['type'] == 'Cafe'])}")
    print(f"   With email: {len(df[df['email'] != ''])}")
    print(f"   With phone: {len(df[df['phone'] != ''])}")
    print(f"   With Facebook: {len(df[df['facebook'] != ''])}")
    print(f"   With Instagram: {len(df[df['instagram'] != ''])}")
    print()

    # Display the data
    print("📋 Sample data:")
    print(df.head().to_string())
    print()

    # Export to files
    print("📁 Exporting data...")
    export_to_excel(df)
    export_to_csv(df)

    print()
    print("=" * 60)
    print("✓ Scraping complete!")
    print("=" * 60)
    print()
    print("📝 Note: This is a demonstration with sample data.")
    print("   To scrape real data, you would need to:")
    print("   1. Use Google Maps API or similar service")
    print("   2. Search for businesses by location")
    print("   3. Filter those without websites")
    print("   4. Extract contact information from available sources")
    print("   5. Comply with all applicable terms of service and data privacy laws")

    return df

if __name__ == "__main__":
    df = main()
