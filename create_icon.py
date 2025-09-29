#!/usr/bin/env python3
from PIL import Image, ImageDraw, ImageFont

# Create a 512x512 purple image
img = Image.new('RGB', (512, 512), color='#8b5cf6')

# Create a drawing object
draw = ImageDraw.Draw(img)

# Draw a white "V" in the center (simplified approach)
# Using basic text with system font
try:
    # Try to use a large font
    font = ImageFont.truetype("/System/Library/Fonts/Helvetica.ttc", 300)
except:
    # Fallback to default font
    font = ImageFont.load_default()

# Draw the V
draw.text((256, 256), "V", fill='white', font=font, anchor="mm")

# Save the image
img.save('build/icon.png')
print("Icon created successfully!")
