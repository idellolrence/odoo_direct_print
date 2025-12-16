{
    'name': 'Direct Print Product Labels',
    'version': '19.0.1.0.0',
    'summary': 'Adds a direct print button for product labels.',
    'description': 'This module adds a button to the product label wizard to render the report as HTML for browser printing.',
    'author': 'Achieve Without Borders, Inc.',
    'category': 'Product Management',
    'license': "LGPL-3",
    'depends': ['web', 'product', 'stock'],
    'data': [
        'views/direct_print_actions.xml',
        'views/product_label_layout_views.xml',
        'views/product_label_layout_button_view.xml',
        'views/product_label_price_hide.xml',
    ],
    'assets': {
        'web.assets_backend': [
            'direct_print_label/static/src/js/direct_print_label.js',
        ],
    },
    'installable': True,
    'application': False,
    'auto_install': False,
}
