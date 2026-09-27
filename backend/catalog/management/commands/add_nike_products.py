from django.core.management.base import BaseCommand
from django.utils.text import slugify

from catalog.models import Brand, Category, Product, ProductVariant


PRODUCTS = [
    ('Nike Air Force 1 07', 'Lifestyle / Classic sneaker', 1450000, 'lifestyle'),
    ('Nike Dunk Low Retro', 'Lifestyle / Streetwear', 1500000, 'streetwear'),
    ('Nike Air Max 90', 'Lifestyle / Air Max', 1700000, 'air-max'),
    ('Nike Air Max Dn', 'Modern Air Max / Lifestyle', 1850000, 'air-max'),
    ('Nike Zoom Vomero 5', 'Lifestyle / Running-inspired sneaker', 1900000, 'running-inspired'),
    ('Nike P-6000', 'Retro/Y2K sneaker', 1350000, 'y2k'),
    ('Nike V5 RNR', 'Affordable Y2K / Everyday sneaker', 950000, 'everyday'),
    ('Nike Cortez', 'Classic retro sneaker', 1250000, 'retro'),
    ('Nike Pegasus 41 GORE-TEX', 'Running shoe', 2100000, 'running'),
    ('Nike Mercurial Vapor 17 Elite', 'Football boot', 2800000, 'football-boots'),
]

SIZES = ['40', '41', '42', '43', '44', '45']


class Command(BaseCommand):
    help = 'Add requested Nike products to the Fly Kicks catalog.'

    def handle(self, *args, **options):
        brand, _ = Brand.objects.update_or_create(
            slug='nike',
            defaults={'name': 'Nike', 'active': True},
        )

        created = 0
        updated = 0

        for index, (name, description, base_price, category_slug) in enumerate(PRODUCTS, start=20):
            category_name = category_slug.replace('-', ' ').title()
            category, _ = Category.objects.update_or_create(
                slug=category_slug,
                defaults={
                    'name': category_name,
                    'active': True,
                    'display_order': index,
                },
            )

            placeholder = f'https://placehold.co/900x700/f8fafc/111827?text={slugify(name).replace("-", "+")}'
            product, was_created = Product.objects.update_or_create(
                name=name,
                defaults={
                    'brand': brand,
                    'category': category,
                    'description': description,
                    'base_price': base_price,
                    'main_image_url': placeholder,
                    'active': True,
                    'featured': index < 24,
                    'display_order': index,
                },
            )

            if was_created:
                created += 1
            else:
                updated += 1

            for size in SIZES:
                sku = f'NIKE-{slugify(name).upper().replace("-", "")}-{size}'
                ProductVariant.objects.update_or_create(
                    sku=sku,
                    defaults={
                        'product': product,
                        'size': size,
                        'color': 'Assorted',
                        'total_stock': 10,
                        'reserved_stock': 0,
                        'sold_stock': 0,
                        'low_stock_threshold': 3,
                        'active': True,
                    },
                )

        self.stdout.write(self.style.SUCCESS(f'Nike products complete: {created} created, {updated} updated.'))
