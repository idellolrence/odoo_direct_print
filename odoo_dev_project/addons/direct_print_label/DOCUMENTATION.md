# Direct Print Product Labels Documentation

## 1. Purpose

This module enhances Odoo's inventory functionality by adding a "Direct Print" button to the product label printing wizard. This was accomplished by extending and modifying existing Odoo community source code related to inventory applications. It is designed to streamline the label printing process by sending the generated labels directly to the browser's print dialog, which can be configured to print to a thermal label printer (e.g., Dymo). This bypasses the default behavior of downloading a PDF file.

## 2. Requirements

*   An Odoo instance with the `web`, `product`, and `stock` modules installed.
*   A web browser with popup windows enabled for the Odoo domain.
*   A thermal label printer (e.g., Dymo) configured on the client machine. The label layout should be designed for the specific label size and printer.
*   The system must be capable of printing product labels containing the Product Name, Barcode number, and Shop Name. **Note:** The exact content of the label is determined by the underlying Odoo QWeb report template (e.g., `product.report_productlabel` or `product.report_productlabel_dymo`). This module relies on those templates to provide the required fields.
*   The solution must support printing multiple copies of labels and labels for multiple products simultaneously.
*   The core requirement is to enable direct printing to a physical printer, bypassing Odoo's default behavior of generating a PDF for download.

## 3. Usage

### Printing a single product label from the product form

1.  Navigate to **Inventory > Products > Products**.
2.  Open the desired product form.
3.  Click the **Print Labels** button in the header.
4.  In the wizard that appears, select the label layout designed for your thermal printer (e.g., a Dymo layout).
5.  Click the **Direct Print** button.
6.  The browser's print dialog will appear. Select your thermal printer and confirm printing.

### Printing multiple product labels from the list view

1.  Navigate to **Inventory > Products > Products**.
2.  Switch to the list view.
3.  Select the checkboxes next to the products you want to print labels for.
4.  From the **Action** menu, select **Print Labels**.
5.  In the wizard, specify the quantity for each product.
6.  Select the appropriate label layout.
7.  Click the **Direct Print** button.
8.  The browser's print dialog will appear. Select your thermal printer and confirm printing.

## 4. File Structure

The `direct_print_label` module consists of the following key files, separating the backend (Python) from the frontend (XML/JavaScript):

*   `__manifest__.py`: The module's definition file. It declares dependencies (`web`, `product`, `stock`), data files (views), and asset files (JavaScript).

*   `models/product_label_layout.py`: **Backend Logic**. This Python file extends the `product.label.layout` model to add the `get_report_html` method. This method is called from the frontend and is responsible for generating the raw HTML of the product labels based on the selected products and quantities.

*   `views/product_label_layout_button_view.xml`: **User Interface (UI)**. This XML file adds the "Direct Print" button to the product label wizard form, making it visible to the user.

*   `views/direct_print_actions.xml`: **Action Definition**. This XML file defines the client action that links the "Direct Print" button click to a specific JavaScript function.

*   `views/product_label_price_hide.xml`: **Label Template Modification**. This XML file inherits from Odoo's default label report templates to inject CSS that hides the price from being displayed on the final printed label.

*   `static/src/js/direct_print_label.js`: **Frontend Logic**. This JavaScript file contains the code that runs in the browser when the "Direct Print" button is clicked. It calls the backend Python method to get the label HTML, opens a new browser window, injects the HTML and print-specific CSS, and finally triggers the browser's print dialog.

## 5. Customization

The layout and dimensions for labels printed via the "Direct Print" button (specifically for Dymo and ZPL layouts) are controlled entirely by CSS within a single file.

**File to Edit:** `static/src/js/direct_print_label.js`

Inside this file, you will find a `<style>` block that contains all the relevant rules.

### IMPORTANT: Browser Print Settings

For the layout to work correctly, you **must** set the **Margins** to **'None'** in your browser's print dialog window. This setting is usually found under a "More settings" or "Advanced" section. Failure to do so will result in incorrect margins and a misaligned label.

### Modifying Label Size

To change the overall size of the label to match your sticker paper, modify the `width` and `height` properties of the `.o_label_sheet.o_label_dymo` rule.

```css
/* === HOW TO CUSTOMIZE LABEL SIZE === */
/* Modify the width and height properties below. */
.o_label_sheet.o_label_dymo {
    width: 30mm;
    height: 20mm;
    padding: 1mm !important; /* Internal spacing */
    /* ... other properties ... */
}
```

### Modifying Barcode Size

To change the dimensions of the barcode, modify the `width` and `height` properties of the barcode rule.

```css
/* === HOW TO CUSTOMIZE BARCODE SIZE === */
/* Modify the width and height properties below. */
.o_label_small_barcode [data-widget='barcode'] > svg,
.o_label_small_barcode [data-widget='barcode'] > img {
    width: 24mm !important;
    height: 6mm !important;
    /* ... other properties ... */
}
```

### Modifying Text Size

To change the font size for the product name and other text fields, modify the `font-size` properties for the relevant classes.

```css
/* === HOW TO CUSTOMIZE TEXT SIZE === */
/* Modify the font-size properties for the elements below. */
.o_label_name {
    font-size: 8pt;
    line-height: 1.1;
}
.o_label_left_column {
    font-size: 7pt;
}
```

