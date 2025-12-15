/** @odoo-module **/

import { registry } from "@web/core/registry";

registry.category("actions").add("direct_print_invoice.action", async (env, action) => {
    const activeIds = action.context.active_ids || [env.context.active_id];
    if (activeIds.length === 1) {
        const resId = activeIds[0];
        // The report action for the main customer invoice
        const reportName = 'account.report_invoice'; 
        const reportUrl = `/report/html/${reportName}/${resId}`;
        
        const printWindow = window.open(reportUrl, '_blank');
        
        if (printWindow) {
            printWindow.onload = function() {
                // Directly inject the style into the new window's head
                const style = printWindow.document.createElement('style');
                style.innerHTML = `
                    @media print {
                        /* 1. Neutralize the body's conflicting .container class */
                        body.container {
                            width: 100% !important;
                            max-width: 100% !important;
                            padding: 0 !important;
                            margin: 0 !important;
                        }

                        /* 2. Target the specific article element and apply the layout */
                        .article.o_report_layout_standard {
                            width: 820px !important;
                            margin: 0 auto !important;
                        }

                        /* 3. Force hidden columns to appear for print */
                        .d-md-table-cell {
                            display: table-cell !important;
                        }

                        /* 4. Force the totals section into a correctly-sized column */
                        #right-elements.col-md-5 {
                            width: 41.66% !important;
                            float: right !important;
                        }

                        /* 5. Force the footer to the bottom of the page */
                        .footer {
                            position: fixed !important;
                            bottom: 0 !important;
                            left: 0 !important;
                            right: 0 !important;
                            width: 100% !important;
                        }

                        /* 6. Add space above the totals/payment section */
                        div.overflow-hidden {
                            margin-top: 50px !important;
                        }
                    }
                `;
                printWindow.document.head.appendChild(style);

                setTimeout(() => {
                    printWindow.print();
                    // You can uncomment the line below to automatically close the tab after printing
                    // setTimeout(() => printWindow.close(), 1000);
                }, 500); // A delay ensures the styles are applied before printing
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
