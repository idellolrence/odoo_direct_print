/** @odoo-module **/

import { registry } from "@web/core/registry";
import { _t } from "@web/core/l10n/translation"; // Import _t directly

registry.category("actions").add("direct_print_label.action", async (env, action) => {
    const wizardId = action.context.active_id;

    if (wizardId) {
        try {
            // Call the new Python method to get the rendered HTML directly
            const reportHtml = await env.services.orm.call(
                "product.label.layout",
                "get_report_html",
                [wizardId]
            );

            // If the environment has been canceled (e.g., dialog closed), stop further processing
            // if (env.isCanceled()) { // env.isCanceled is not a function in this context
            //     return;
            // }

            if (reportHtml) {
                const printWindow = window.open('', '_blank'); // Open a blank new window
                if (printWindow) {
                    printWindow.document.open();
                    printWindow.document.write(reportHtml);
                    printWindow.document.close();

                    printWindow.onload = function() {
                        const style = printWindow.document.createElement('style');
                        style.innerHTML = `
                            @media print {
                                html, body {
                                    margin: 0 !important;
                                    padding: 0 !important;
                                }
                                * {
                                    box-sizing: border-box !important;
                                }
                                /* Reset specific report container margins/paddings that might cause cutoff */
                                .o_label_sheet, .page, .o_label_full {
                                    margin: 0 !important;
                                    padding: 0 !important;
                                }
                                table.my-0.table.table-sm.table-borderless {
                                    margin-left: 0 !important;
                                    padding-left: 0 !important;
                                    /* Ensure it takes full available width */
                                    width: 100% !important;
                                    table-layout: fixed !important; /* Helps with table width distribution */
                                }
                                /* Add other print-specific styles here */
                                .o_label_flex {
                                    page-break-inside: avoid;
                                }
                                /* CSS to hide the price elements */
                                .o_label_price,
                                .o_label_price_medium,
                                .o_label_price_small {
                                    display: none !important;
                                }
                            }
                        `;
                        printWindow.document.head.appendChild(style);

                        setTimeout(() => {
                            printWindow.print();
                            // Optional: close the window after a delay
                            // setTimeout(() => printWindow.close(), 1000);
                        }, 500); // Delay to ensure styles are applied
                    };
                } else {
                    env.services.notification.add(
                        _t("Popup blocked. Please allow popups for this site to print directly."),
                        { type: "danger" }
                    );
                }
            } else {
                env.services.notification.add(
                    _t("Failed to get report HTML."),
                    { type: "warning" }
                );
            }
        } catch (e) {
            env.services.notification.add(
                _t("An error occurred while trying to print the labels: ") + e.message,
                { type: "danger" }
            );
        }
    } else {
        env.services.notification.add(
            _t("Could not find the wizard record. Please try again."),
            { type: "warning" }
        );
    }
});