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

            if (reportHtml) {
                // *** Start DOM Manipulation for precise layout control ***
                const parser = new DOMParser();
                const doc = parser.parseFromString(reportHtml, "text/html");
                let finalHtml = ''; // Initialize an empty string to build our HTML

                const allLabelDivs = doc.querySelectorAll('.o_label_sheet.o_label_dymo');

                if (allLabelDivs.length > 0) {
                    allLabelDivs.forEach((targetLabelDiv, index) => {
                        // --- Start Restructuring on EACH label div ---
                        const barcodeImgContainer = targetLabelDiv.querySelector('.o_label_small_barcode');
                        const allNameDivs = targetLabelDiv.querySelectorAll('.o_label_name');
                        const shopNameDiv = targetLabelDiv.querySelector('.o_label_left_column');
                        
                        let barcodeNumDiv, productNameDiv;
                        if (allNameDivs.length >= 2) {
                            barcodeNumDiv = allNameDivs[0];
                            productNameDiv = allNameDivs[1];
                        }

                        if (barcodeImgContainer && barcodeNumDiv && productNameDiv && shopNameDiv) {
                            const flexContainer = doc.createElement('div');
                            flexContainer.style.display = 'flex';
                            flexContainer.style.justifyContent = 'space-between';
                            flexContainer.style.alignItems = 'center';
                            flexContainer.style.width = '100%';
                            flexContainer.style.marginBottom = '2px';

                            flexContainer.appendChild(barcodeNumDiv);
                            flexContainer.appendChild(shopNameDiv);
                            
                            // Use insertBefore to place the flex container before the product name div
                            productNameDiv.parentNode.insertBefore(flexContainer, productNameDiv);

                            const barcodeImg = barcodeImgContainer.querySelector('img');
                            if (barcodeImg) {
                                barcodeImg.style.width = '26mm';
                                barcodeImg.style.height = '7mm';
                                barcodeImg.style.maxWidth = '100%';
                                barcodeImg.style.objectFit = 'contain';
                                barcodeImgContainer.style.marginBottom = '-4px';
                            }
                            
                            barcodeNumDiv.style.textAlign = 'left';
                            barcodeNumDiv.style.fontSize = '6pt';
                            barcodeNumDiv.style.lineHeight = '1';
                            barcodeNumDiv.style.height = 'auto';
                            barcodeNumDiv.style.margin = '0';
                            
                            shopNameDiv.style.textAlign = 'right';
                            shopNameDiv.style.fontSize = '6pt';
                            shopNameDiv.style.lineHeight = '1';
                            
                            productNameDiv.style.textAlign = 'left';
                            productNameDiv.style.fontSize = '6pt';
                            productNameDiv.style.lineHeight = '1.0';
                            productNameDiv.style.whiteSpace = 'normal';
                            productNameDiv.style.wordBreak = 'break-all';
                            productNameDiv.style.height = 'auto';
                        }
                        
                        // Check if it's the last label to prevent the blank page issue
                        if (index === allLabelDivs.length - 1) {
                            targetLabelDiv.style.pageBreakAfter = 'auto';
                        } else {
                            targetLabelDiv.style.pageBreakAfter = 'always';
                        }

                        finalHtml += targetLabelDiv.outerHTML;
                    });
                } else {
                    finalHtml = reportHtml; // Fallback
                }
                // *** End DOM Manipulation ***

                const printWindow = window.open('', '_blank');
                if (printWindow) {
                    const fullHtml = `
                        <!DOCTYPE html>
                        <html>
                        <head>
                            <title>Print Labels</title>
                            <style>
                                /* This CSS is now solely for ensuring the print environment is clean. */
                                * {
                                    margin: 0 !important;
                                    padding: 0 !important;
                                    box-sizing: border-box !important;
                                }
                                body, html {
                                    width: 100%; height: 100%;
                                }
                                .o_label_sheet.o_label_dymo {
                                    width: 30mm; height: 20mm; padding: 1mm !important;
                                    /* page-break-after is now handled by the script */
                                    display: block;
                                    text-align: left; overflow: hidden;
                                    display: flex; flex-direction: column;
                                }
                                .o_label_full {
                                    width: 100% !important; height: 100% !important;
                                    text-align: left;
                                }
                                .o_label_price, .o_label_price_medium, .o_label_price_small {
                                    display: none !important;
                                }
                            </style>
                        </head>
                        <body>
                            ${finalHtml}
                            <script>
                                window.onload = function() { window.print(); };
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
        } finally {
            // Explicitly return a close action to prevent race conditions
            return { type: 'ir.actions.act_window_close' };
        }
    } else {
        env.services.notification.add(
            _t("Could not find the wizard record. Please try again."),
            { type: "warning" }
        );
    }
});