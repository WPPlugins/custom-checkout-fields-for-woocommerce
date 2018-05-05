/**
 * alg-wc-ccf-select2.js
 *
 * @version 1.0.0
 * @since   1.0.0
 * @author  Algoritmika Ltd.
 */

jQuery(document).ready(function() {
	for (var i = 0, len = alg_wc_ccf_select2.fields.length; i < len; i++) {
		jQuery("#"+alg_wc_ccf_select2.fields[i].field_id).select2({
			minimumInputLength: alg_wc_ccf_select2.fields[i].minimumInputLength,
			maximumInputLength: alg_wc_ccf_select2.fields[i].maximumInputLength,
		});
	}
});
