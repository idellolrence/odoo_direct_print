# -*- coding: utf-8 -*-

from odoo import models, api
from odoo.exceptions import UserError # Import UserError

class ProductLabelLayout(models.TransientModel):
    _inherit = 'product.label.layout'

    @api.model
    def get_report_html(self, wizard_id):
        """
        This method is called from JavaScript. It renders the QWeb report
        for the given wizard data and returns it as an HTML string.
        """
        if not wizard_id:
            return ""

        # Get the wizard record
        wizard = self.env['product.label.layout'].browse(wizard_id)

        # Get the report action dictionary
        report_action = wizard.process()

        report_name = report_action.get('report_name')
        data = report_action.get('data')
        docids = [int(p) for p in data.get('quantity_by_product', {}).keys()] if data and data.get('quantity_by_product') else []

        if not report_name:
            return ""
        
        if not docids:
            raise UserError("No products selected for printing.")

        # Convert integer keys in quantity_by_product to strings
        if data and 'quantity_by_product' in data:
            data['quantity_by_product'] = {str(k): v for k, v in data['quantity_by_product'].items()}

        # Render the QWeb report to an HTML string
        report = self.env['ir.actions.report']._get_report_from_name(report_name)
        html_content = report._render_qweb_html(report_name, docids, data=data)
        
        # _render_qweb_html can return a tuple (body, assets) or just the body
        if isinstance(html_content, (list, tuple)):
            html_content = html_content[0]

        return html_content.decode('utf-8')