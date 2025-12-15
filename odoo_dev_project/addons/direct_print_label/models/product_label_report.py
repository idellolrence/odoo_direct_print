# -*- coding: utf-8 -*-

from odoo import models
from odoo.addons.product.report.product_label_report import _prepare_data

class ReportProductReport_Producttemplatelabel2x7(models.AbstractModel):
    _inherit = 'report.product.report_producttemplatelabel2x7'

    def _get_report_values(self, docids, data):
        # The original _prepare_data expects quantity_by_product keys to be strings.
        # However, the process() method from product.label.layout returns integer keys.
        # We need to convert these keys to strings before _prepare_data is called.
        if data and 'quantity_by_product' in data:
            data['quantity_by_product'] = {str(k): v for k, v in data['quantity_by_product'].items()}
        
        return super()._get_report_values(docids, data)

# Inherit other report models as well for completeness if they all use _prepare_data
class ReportProductReport_Producttemplatelabel4x7(models.AbstractModel):
    _inherit = 'report.product.report_producttemplatelabel4x7'

    def _get_report_values(self, docids, data):
        if data and 'quantity_by_product' in data:
            data['quantity_by_product'] = {str(k): v for k, v in data['quantity_by_product'].items()}
        return super()._get_report_values(docids, data)

class ReportProductReport_Producttemplatelabel4x12(models.AbstractModel):
    _inherit = 'report.product.report_producttemplatelabel4x12'

    def _get_report_values(self, docids, data):
        if data and 'quantity_by_product' in data:
            data['quantity_by_product'] = {str(k): v for k, v in data['quantity_by_product'].items()}
        return super()._get_report_values(docids, data)

class ReportProductReport_Producttemplatelabel4x12noprice(models.AbstractModel):
    _inherit = 'report.product.report_producttemplatelabel4x12noprice'

    def _get_report_values(self, docids, data):
        if data and 'quantity_by_product' in data:
            data['quantity_by_product'] = {str(k): v for k, v in data['quantity_by_product'].items()}
        return super()._get_report_values(docids, data)

class ReportProductReport_Producttemplatelabel_Dymo(models.AbstractModel):
    _inherit = 'report.product.report_producttemplatelabel_dymo'

    def _get_report_values(self, docids, data):
        if data and 'quantity_by_product' in data:
            data['quantity_by_product'] = {str(k): v for k, v in data['quantity_by_product'].items()}
        return super()._get_report_values(docids, data)