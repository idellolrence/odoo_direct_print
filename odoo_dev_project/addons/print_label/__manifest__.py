{
    'name': 'Print Label',
    'version': '1.0',
    'summary': 'A custom module for printing labels.',
    'description': """
        This module allows users to print custom labels for various records.
    """,
    'author': 'Your Name',
    'website': 'https://www.yourwebsite.com',
    'category': 'Uncategorized',
    'depends': ['base'],
    'data': [
        'security/ir.model.access.csv',
        'report/print_label_report.xml',
        'views/print_label_views.xml'
    ],
    'installable': True,
    'application': True,
    'auto_install': False,
    'assets': {
        'web.assets_backend': [
            'print_label/static/src/js/direct_print.js',
        ],
    },
}
