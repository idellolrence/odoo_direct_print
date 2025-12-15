from odoo import models, fields

class PrintLabel(models.Model):
    _name = 'print.label'
    _description = 'Print Label'

    name = fields.Char(string='Name', required=True)
    barcode = fields.Char(string='Barcode')

    def action_print_label(self):
        return self.env.ref('print_label.action_report_print_label').report_action(self)
