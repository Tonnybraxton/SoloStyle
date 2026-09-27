from django.contrib import admin

from .models import Brand, Category, Product, ProductImage, ProductVariant, SiteSetting


class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1
    fields = ('image_url', 'alt_text', 'display_order')


class ProductVariantInline(admin.TabularInline):
    model = ProductVariant
    extra = 1
    fields = (
        'size',
        'color',
        'sku',
        'price_adjustment',
        'total_stock',
        'reserved_stock',
        'sold_stock',
        'low_stock_threshold',
        'active',
    )
    readonly_fields = ()


@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'active', 'display_order', 'updated_at')
    list_editable = ('active', 'display_order')
    prepopulated_fields = {'slug': ('name',)}
    search_fields = ('name', 'description')


@admin.register(Brand)
class BrandAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'active', 'display_order', 'updated_at')
    list_editable = ('active', 'display_order')
    prepopulated_fields = {'slug': ('name',)}
    search_fields = ('name', 'description')


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'brand', 'category', 'base_price', 'active', 'featured', 'updated_at')
    list_filter = ('active', 'featured', 'brand', 'category')
    list_editable = ('active', 'featured')
    search_fields = ('name', 'description', 'brand__name', 'category__name')
    prepopulated_fields = {'slug': ('name',)}
    inlines = [ProductImageInline, ProductVariantInline]
    fieldsets = (
        ('Product Details', {
            'fields': ('name', 'slug', 'brand', 'category', 'description', 'base_price', 'main_image_url')
        }),
        ('Storefront Controls', {
            'fields': ('active', 'featured', 'display_order')
        }),
    )


@admin.register(ProductVariant)
class ProductVariantAdmin(admin.ModelAdmin):
    list_display = ('sku', 'product', 'size', 'color', 'total_stock', 'reserved_stock', 'sold_stock', 'available_stock_display', 'active')
    list_filter = ('active', 'product__brand', 'product__category', 'size', 'color')
    search_fields = ('sku', 'product__name', 'size', 'color')
    list_editable = ('active',)

    @admin.display(description='Available')
    def available_stock_display(self, obj):
        return obj.available_stock


@admin.register(SiteSetting)
class SiteSettingAdmin(admin.ModelAdmin):
    list_display = ('site_name', 'contact_person', 'phone', 'email', 'location', 'updated_at')

    def has_add_permission(self, request):
        return not SiteSetting.objects.exists()
