/** @odoo-module **/

import { registry } from "@web/core/registry";
import { _t } from "@web/core/l10n/translation"; // Import _t directly

registry.category("actions").add("direct_print_label.action", async (env, action) => {
    const wizardId = action.context.active_id;

    if (wizardId) {
        try {
            // Call the Python method to get the rendered HTML string
            const reportHtml = await env.services.orm.call(
                "product.label.layout",
                "get_report_html",
                [wizardId]
            );

            console.log("Report Data:", reportHtml);

            if (reportHtml) {
                const printWindow = window.open('', '_blank');
                if (printWindow) {
                    const fullHtml = `
                        <!DOCTYPE html>
                        <html>
                        <head>
                            <title>Print Labels</title>
                            <style>
                                /* This CSS is now the single source of truth for the direct print layout. */
                                
                                /* Aggressive global reset to override any inherited styles from Odoo's assets */
                                * {
                                    margin: 0 !important;
                                    padding: 0 !important;
                                    box-sizing: border-box !important;
                                }

                                body, html {
                                    /* Ensure body and html take up the full space */
                                    width: 100%;
                                    height: 100%;
                                }
                                
                                /* 
                                 * Style the label container. This is the key to fixing the layout.
                                 * We make it the exact size of the sticker paper.
                                 *
                                 * === HOW TO CUSTOMIZE LABEL SIZE ===
                                 * Modify the width and height properties below.
                                 */
                                .o_label_sheet.o_label_dymo {
                                    width: 30mm;
                                    height: 20mm;
                                    padding: 1mm !important; /* Our desired internal spacing, re-applied with !important */
                                    page-break-after: always; /* Each label on a new page */
                                    display: block;
                                    text-align: left;
                                    overflow: hidden; /* Prevent content spillover */
                                }
                                .o_label_full {
                                    width: 100% !important;
                                    height: 100% !important;
                                }
                                /* 
                                 * === HOW TO CUSTOMIZE BARCODE SIZE ===
                                 * Modify the width and height properties below.
                                 */
                                .o_label_small_barcode [data-widget='barcode'] > svg,
                                .o_label_small_barcode [data-widget='barcode'] > img {
                                    width: 24mm !important;
                                    height: 6mm !important;
                                    max-height: 100%;
                                    object-fit: contain; /* Ensure the barcode image scales down to fit */
                                }
                                /* 
                                 * === HOW TO CUSTOMIZE TEXT SIZE ===
                                 * Modify the font-size properties for the elements below.
                                 */
                                .o_label_name {
                                    font-size: 8pt;
                                    line-height: 1.1;
                                }
                                .o_label_left_column {
                                    font-size: 7pt;
                                }
                                .o_label_price, .o_label_price_medium, .o_label_price_small {
                                    display: none !important;
                                }
                            </style>
                        </head>
                        <body>
                            ${reportHtml}
                            <script>
                                window.onload = function() {
                                    window.print();
                                };
                            </script>
                        </body>
                        </html>
                    `;

                    printWindow.document.open();
                    printWindow.document.write(fullHtml);
                    printWindow.document.close();

                } else {
                    env.services.notification.add(
                        _t("Popup blocked. Please allow popups for this site to print directly."),
                        { type: "danger" }
                    );
                }
            } else {
                env.services.notification.add(
                    _t("Failed to get report HTML (the server returned an empty response)."),
                    { type: "warning", sticky: true }
                );
            }
        } catch (e) {
            env.services.notification.add(
                _t("An error occurred while trying to print the labels: ") + e.message,
                { type: "danger", sticky: true }
            );
        }
    } else {
        env.services.notification.add(
            _t("Could not find the wizard record. Please try again."),
            { type: "warning" }
        );
    }
});