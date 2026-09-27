from django.http import JsonResponse
from django.db.models import Q
from django.shortcuts import get_object_or_404
from django.views.decorators.http import require_GET

from .models import Brand, Category, Product, SiteSetting


def serialize_product(product):
    image_urls = []
    if product.main_image_url:
        image_urls.append(product.main_image_url)
    image_urls.extend(image.image_url for image in product.images.all())

    return {
        'id': str(product.id),
        'name': product.name,
        'brand': product.brand.name,
        'description': product.description,
        'basePrice': product.base_price,
        'imageUrls': image_urls,
        'category': product.category.slug,
        'active': product.active,
        'featured': product.featured,
        'createdAt': product.created_at.isoformat(),
        'updatedAt': product.updated_at.isoformat(),
        'variants': [
            {
                'id': str(variant.id),
                'productId': str(product.id),
                'size': variant.size,
                'color': variant.color,
                'sku': variant.sku,
                'priceAdjustment': variant.price_adjustment,
                'totalStock': variant.total_stock,
                'reservedStock': variant.reserved_stock,
                'soldStock': variant.sold_stock,
                'availableStock': variant.available_stock,
            }
            for variant in product.variants.all()
            if variant.active
        ],
    }


@require_GET
def products(request):
    queryset = (
        Product.objects.filter(active=True)
        .select_related('brand', 'category')
        .prefetch_related('images', 'variants')
    )

    category = request.GET.get('category')
    if category:
        queryset = queryset.filter(category__slug=category)

    brand = request.GET.get('brand')
    if brand:
        queryset = queryset.filter(brand__slug=brand)

    search = request.GET.get('search')
    if search:
        queryset = queryset.filter(
            Q(name__icontains=search) |
            Q(description__icontains=search) |
            Q(brand__name__icontains=search) |
            Q(category__name__icontains=search)
        )

    featured = request.GET.get('featured')
    if featured in ('true', '1'):
        queryset = queryset.filter(featured=True)

    return JsonResponse([serialize_product(product) for product in queryset.distinct()], safe=False)


@require_GET
def product_detail(request, product_id):
    product = get_object_or_404(
        Product.objects.select_related('brand', 'category').prefetch_related('images', 'variants'),
        id=product_id,
        active=True,
    )
    return JsonResponse(serialize_product(product))


@require_GET
def categories(request):
    data = [
        {
            'id': category.id,
            'name': category.name,
            'slug': category.slug,
            'description': category.description,
        }
        for category in Category.objects.filter(active=True)
    ]
    return JsonResponse(data, safe=False)


@require_GET
def brands(request):
    data = [
        {
            'id': brand.id,
            'name': brand.name,
            'slug': brand.slug,
            'description': brand.description,
        }
        for brand in Brand.objects.filter(active=True)
    ]
    return JsonResponse(data, safe=False)


@require_GET
def site_settings(request):
    settings = SiteSetting.objects.first() or SiteSetting.objects.create()
    return JsonResponse({
        'siteName': settings.site_name,
        'contactPerson': settings.contact_person,
        'phone': settings.phone,
        'email': settings.email,
        'location': settings.location,
        'deliveryNote': settings.delivery_note,
        'homepageNotice': settings.homepage_notice,
    })
