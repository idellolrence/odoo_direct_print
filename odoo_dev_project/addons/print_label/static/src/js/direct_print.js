/** @odoo-module **/

import { registry } from "@web/core/registry";

registry.category("actions").add("print_label.action_direct_print", async (env, action) => {
    const activeIds = action.context.active_ids || [env.context.active_id];
    if (activeIds.length === 1) {
        const resId = activeIds[0];
        const reportName = 'print_label.action_report_print_label';
        const reportUrl = `/report/html/${reportName}/${resId}`;
        
        const printWindow = window.open(reportUrl, '_blank');
        
        if (printWindow) {
            printWindow.onload = function() {
                setTimeout(() => {
                    printWindow.print();
                    // You can uncomment the line below to automatically close the tab after printing
                    // setTimeout(() => printWindow.close(), 1000);
                }, 500); // A delay helps ensure the content is fully loaded before printing
            };
        } else {
            env.services.notification.add(
                env._t("Popup blocked. Please allow popups for this site to print directly."),
                { type: "danger" }
            );
        }
    } else {
        env.services.notification.add(
            env._t("Please select a single record to print."),
            { type: "warning" }
        );
    }
});
