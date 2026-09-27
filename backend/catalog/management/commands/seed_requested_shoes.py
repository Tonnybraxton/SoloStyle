from django.core.management.base import BaseCommand
from django.db import transaction

from catalog.models import Brand, Category, Product


SHOES = {
    "Adidas": [
        ("Adidas Samba OG", "Lifestyle / Streetwear"),
        ("Adidas Gazelle Indoor", "Lifestyle / Retro"),
        ("Adidas Campus 00s", "Lifestyle / Streetwear"),
        ("Adidas Superstar", "Classic / Lifestyle"),
        ("Adidas Handball Spezial", "Retro / Lifestyle"),
        ("Adidas Stan Smith", "Classic sneaker"),
        ("Adidas Ultraboost", "Running / Lifestyle"),
        ("Adidas Adizero Evo SL", "Running"),
        ("Adidas Predator", "Football boots"),
        ("Adidas Harden", "Basketball"),
    ],
    "Puma": [
        ("Puma Speedcat OG", "Lifestyle / Motorsport"),
        ("Puma Palermo", "Lifestyle / Terrace"),
        ("Puma Suede Classic", "Classic sneaker"),
        ("Puma RS-X", "Lifestyle / Chunky sneaker"),
        ("Puma Mostro", "Lifestyle / Retro"),
        ("Puma Deviate NITRO 4", "Running"),
        ("Puma FUTURE 9 Ultimate FG", "Football boots"),
        ("Puma KING Top FG/AG", "Football boots"),
        ("Puma MB.05", "Basketball / LaMelo Ball"),
        ("Puma All-Pro NITRO 2", "Basketball"),
    ],
    "New Balance": [
        ("New Balance 327", "Lifestyle / Retro"),
        ("New Balance 574", "Classic / Lifestyle"),
        ("New Balance 740", "Lifestyle / Retro runner"),
        ("New Balance 9060", "Lifestyle / Chunky sneaker"),
        ("New Balance 990v4", "Premium lifestyle"),
        ("New Balance 992", "Premium lifestyle"),
        ("New Balance Made in UK 991v2", "Premium lifestyle"),
        ("New Balance FuelCell Rebel v5", "Running"),
        ("New Balance SuperComp Elite v6", "Performance running"),
        ("New Balance Fresh Foam X 1080", "Running"),
    ],
    "Jordan": [
        ("Air Jordan 1 Low", "Lifestyle"),
        ("Air Jordan 1 Mid", "Lifestyle"),
        ("Air Jordan 3 Retro", "Retro basketball / Lifestyle"),
        ("Air Jordan 4 Retro", "Retro basketball / Lifestyle"),
        ("Air Jordan 5 Retro", "Retro basketball / Lifestyle"),
        ("Air Jordan 11 Retro Low", "Retro / Lifestyle"),
        ("Jordan Spizike Low", "Lifestyle"),
        ("Air Jordan MVP 92", "Lifestyle"),
        ("Jordan Tatum 4", "Basketball"),
        ("Jordan Luka 77", "Basketball"),
    ],
    "Under Armour": [
        ("Under Armour Phantom 4", "Lifestyle / Training"),
        ("Under Armour Charged Assert 10", "Running"),
        ("Under Armour Rogue 5", "Running"),
        ("Under Armour Sonic 7", "Running"),
        ("Under Armour Infinite Pro", "Running"),
        ("Under Armour Infinite Elite 2", "Premium running"),
        ("Under Armour Velociti Pro 2", "Performance running"),
        ("Under Armour Velociti Elite 3", "Racing / Running"),
        ("Under Armour Curry 13", "Basketball"),
        ("Under Armour Lockdown 7", "Basketball"),
    ],
}


def category_name(product_type):
    value = product_type.lower()
    if "football" in value:
        return "Football Boots"
    if "basketball" in value:
        return "Basketball"
    if "running" in value or "racing" in value:
        return "Running"
    return "Lifestyle"


class Command(BaseCommand):
    help = "Add any missing requested Adidas, Puma, New Balance, Jordan and Under Armour shoes."

    @transaction.atomic
    def handle(self, *args, **options):
        created_count = 0
        existing_count = 0

        for brand_order, (brand_name, shoes) in enumerate(SHOES.items(), start=1):
            brand, _ = Brand.objects.get_or_create(
                name=brand_name,
                defaults={"display_order": brand_order, "active": True},
            )

            for product_order, (name, product_type) in enumerate(shoes, start=1):
                category, _ = Category.objects.get_or_create(
                    name=category_name(product_type),
                    defaults={"active": True},
                )
                _, created = Product.objects.get_or_create(
                    name=name,
                    brand=brand,
                    defaults={
                        "category": category,
                        "description": product_type,
                        # A required, deliberately neutral starter price (KES 10,000).
                        "base_price": 1_000_000,
                        "main_image_url": "",
                        "active": True,
                        "display_order": product_order,
                    },
                )
                created_count += int(created)
                existing_count += int(not created)

        self.stdout.write(
            self.style.SUCCESS(
                f"Catalog ready: {created_count} products created, {existing_count} already existed."
            )
        )
