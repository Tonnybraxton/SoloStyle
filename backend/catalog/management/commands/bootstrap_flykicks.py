from django.contrib.auth import get_user_model
from django.core.management.base import BaseCommand

from catalog.models import Brand, Category, Product, ProductImage, ProductVariant, SiteSetting


PRODUCTS = [
    {
        'name': 'Air Max 270',
        'brand': 'Nike',
        'category': 'sneakers',
        'description': 'The Nike Air Max 270 delivers visible cushioning under every step.',
        'base_price': 1200000,
        'images': [
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
            'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500',
        ],
        'variants': [('40', 'Black', 'NIKE-AM270-BLK-40', 15, 2, 3), ('41', 'Black', 'NIKE-AM270-BLK-41', 20, 1, 4), ('42', 'Black', 'NIKE-AM270-BLK-42', 18, 0, 2)],
    },
    {
        'name': 'Ultraboost 22',
        'brand': 'Adidas',
        'category': 'sneakers',
        'description': 'Experience incredible energy return with every step.',
        'base_price': 1500000,
        'images': [
            'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=500',
            'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
        ],
        'variants': [('40', 'Core Black', 'ADIDAS-UB22-BLK-40', 12, 1, 2), ('41', 'Core Black', 'ADIDAS-UB22-BLK-41', 18, 0, 3)],
    },
    {
        'name': 'Chuck Taylor All Star',
        'brand': 'Converse',
        'category': 'sneakers',
        'description': 'The iconic canvas sneaker that has been a symbol of self-expression.',
        'base_price': 750000,
        'images': [
            'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=500',
            'https://images.unsplash.com/photo-1595341888016-a392ef81b7de?w=500',
        ],
        'variants': [('40', 'Black', 'CONV-CT-BLK-40', 35, 2, 5), ('41', 'Black', 'CONV-CT-BLK-41', 40, 3, 7), ('40', 'White', 'CONV-CT-WHT-40', 28, 1, 4)],
    },
    {
        'name': 'Air Force 1 Low',
        'brand': 'Nike',
        'category': 'sneakers',
        'description': 'The classic basketball shoe that never goes out of style.',
        'base_price': 1100000,
        'images': [
            'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500',
            'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500',
        ],
        'variants': [('40', 'White', 'NIKE-AF1-WHT-40', 25, 1, 4), ('41', 'White', 'NIKE-AF1-WHT-41', 30, 2, 3), ('42', 'Black', 'NIKE-AF1-BLK-42', 22, 0, 2)],
    },
    {
        'name': 'Stan Smith',
        'brand': 'Adidas',
        'category': 'sneakers',
        'description': "The world's most popular tennis shoe with minimalist design.",
        'base_price': 950000,
        'images': [
            'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500',
            'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500',
        ],
        'variants': [('40', 'White/Green', 'ADIDAS-SS-WHTGRN-40', 40, 3, 7), ('41', 'White/Green', 'ADIDAS-SS-WHTGRN-41', 35, 2, 5)],
    },
    {
        'name': 'Old Skool',
        'brand': 'Vans',
        'category': 'sneakers',
        'description': 'The classic skate shoe with the iconic side stripe.',
        'base_price': 850000,
        'images': [
            'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500',
            'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=500',
        ],
        'variants': [('40', 'Black/White', 'VANS-OS-BLKWHT-40', 30, 2, 8), ('41', 'Black/White', 'VANS-OS-BLKWHT-41', 25, 1, 4), ('42', 'Navy/White', 'VANS-OS-NVYWHT-42', 20, 0, 3)],
    },
    {
        'name': 'Suede Classic',
        'brand': 'Puma',
        'category': 'sneakers',
        'description': 'The legendary suede sneaker that started the streetwear revolution.',
        'base_price': 800000,
        'images': [
            'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500',
            'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
        ],
        'variants': [('40', 'Red', 'PUMA-SC-RED-40', 18, 1, 2), ('41', 'Blue', 'PUMA-SC-BLU-41', 22, 0, 3)],
    },
    {
        'name': 'Jordan 1 Low',
        'brand': 'Nike',
        'category': 'sneakers',
        'description': 'Inspired by the original AJ1, offering classic style in a low-top silhouette.',
        'base_price': 1350000,
        'images': [
            'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=500',
            'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=500',
        ],
        'variants': [('40', 'Bred', 'NIKE-J1L-BRED-40', 15, 3, 2), ('41', 'White/Black', 'NIKE-J1L-WHTBLK-41', 12, 1, 1)],
    },
    {
        'name': 'Gazelle',
        'brand': 'Adidas',
        'category': 'sneakers',
        'description': 'Retro-inspired sneaker with premium suede upper and classic 3-Stripes.',
        'base_price': 900000,
        'images': [
            'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=500',
            'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500',
        ],
        'variants': [('40', 'Navy', 'ADIDAS-GAZ-NVY-40', 28, 2, 6), ('41', 'Grey', 'ADIDAS-GAZ-GRY-41', 25, 1, 4)],
    },
    {
        'name': 'Authentic',
        'brand': 'Vans',
        'category': 'sneakers',
        'description': 'The original and now iconic Vans side stripe skate shoe.',
        'base_price': 700000,
        'images': [
            'https://images.unsplash.com/photo-1543508282-6319a3e2621f?w=500',
            'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=500',
        ],
        'variants': [('40', 'Black', 'VANS-AUTH-BLK-40', 35, 2, 8), ('41', 'White', 'VANS-AUTH-WHT-41', 30, 1, 5)],
    },
    {
        'name': 'React Element 55',
        'brand': 'Nike',
        'category': 'sneakers',
        'description': 'Futuristic design meets comfortable React foam cushioning.',
        'base_price': 1250000,
        'images': [
            'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
            'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=500',
        ],
        'variants': [('40', 'Black/Volt', 'NIKE-RE55-BLKVLT-40', 20, 1, 3), ('41', 'White/Blue', 'NIKE-RE55-WHTBLU-41', 18, 2, 2), ('42', 'Grey/Orange', 'NIKE-RE55-GRYORG-42', 15, 0, 1)],
    },
    {
        'name': 'RS-X Puma',
        'brand': 'Puma',
        'category': 'sneakers',
        'description': 'Bold chunky sneaker with retro-futuristic design and superior comfort.',
        'base_price': 1050000,
        'images': [
            'https://images.unsplash.com/photo-1551107696-a4b0c5a0d9a2?w=500',
            'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=500',
        ],
        'variants': [('40', 'White/Red', 'PUMA-RSX-WHTRED-40', 24, 2, 4), ('41', 'Black/Yellow', 'PUMA-RSX-BLKYEL-41', 20, 1, 3), ('42', 'Blue/White', 'PUMA-RSX-BLUWHT-42', 16, 0, 2)],
    },
]


class Command(BaseCommand):
    help = 'Create Fly Kicks admin defaults, categories, brands, and sample products.'

    def add_arguments(self, parser):
        parser.add_argument('--username', default='admin')
        parser.add_argument('--password', default='admin12345')
        parser.add_argument('--email', default='Braxtonmaaka1@gmail.com')

    def handle(self, *args, **options):
        settings, _ = SiteSetting.objects.get_or_create()
        settings.site_name = 'Fly Kicks'
        settings.contact_person = 'Braxton Maaka'
        settings.phone = '0791677818'
        settings.email = 'Braxtonmaaka1@gmail.com'
        settings.location = 'Kakamega, Kenya'
        settings.delivery_note = 'Fast delivery across Kenya'
        settings.save()

        for index, name in enumerate(['Sneakers', 'Formal', 'Boots']):
            Category.objects.update_or_create(
                slug=name.lower(),
                defaults={'name': name, 'active': True, 'display_order': index},
            )

        for index, name in enumerate(['Nike', 'Adidas', 'Puma', 'Vans', 'Converse']):
            Brand.objects.update_or_create(
                slug=name.lower(),
                defaults={'name': name, 'active': True, 'display_order': index},
            )

        for index, product_data in enumerate(PRODUCTS):
            brand = Brand.objects.get(name=product_data['brand'])
            category = Category.objects.get(slug=product_data['category'])
            product, _ = Product.objects.update_or_create(
                name=product_data['name'],
                defaults={
                    'brand': brand,
                    'category': category,
                    'description': product_data['description'],
                    'base_price': product_data['base_price'],
                    'main_image_url': product_data['images'][0],
                    'active': True,
                    'featured': index < 3,
                    'display_order': index,
                },
            )

            ProductImage.objects.filter(product=product).delete()
            for image_index, image_url in enumerate(product_data['images'][1:], start=1):
                ProductImage.objects.create(
                    product=product,
                    image_url=image_url,
                    alt_text=f'{product.name} image {image_index + 1}',
                    display_order=image_index,
                )

            for size, color, sku, total, reserved, sold in product_data['variants']:
                ProductVariant.objects.update_or_create(
                    sku=sku,
                    defaults={
                        'product': product,
                        'size': size,
                        'color': color,
                        'total_stock': total,
                        'reserved_stock': reserved,
                        'sold_stock': sold,
                        'active': True,
                    },
                )

        User = get_user_model()
        if not User.objects.filter(username=options['username']).exists():
            User.objects.create_superuser(
                username=options['username'],
                email=options['email'],
                password=options['password'],
            )
            self.stdout.write(self.style.SUCCESS(f"Created admin user '{options['username']}'."))
        else:
            self.stdout.write(f"Admin user '{options['username']}' already exists.")

        self.stdout.write(self.style.SUCCESS('Fly Kicks catalog bootstrap complete.'))
