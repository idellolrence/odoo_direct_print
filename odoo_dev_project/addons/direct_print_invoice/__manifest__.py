{
    'name': 'Direct Print Invoice',
    'version': '1.0',
    'summary': 'Adds a direct print button to invoices.',
    'description': 'This module adds a button to the customer invoice form to directly print the invoice.',
    'author': 'Your Name',
    'website': 'https://www.yourcompany.com',
    'category': 'Accounting/Accounting',
    'depends': ['account'],
    'data': [
        'report/direct_print_actions.xml',
        'views/account_move_view.xml',
    ],
    'assets': {
        'web.assets_backend': [
            'direct_print_invoice/static/src/css/report_style.css',
            'direct_print_invoice/static/src/js/direct_print_invoice.js',
        ],
    },
    'installable': True,
    'application': False,
    'auto_install': False,
}
