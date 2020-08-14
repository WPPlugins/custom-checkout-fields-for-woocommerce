/**
 * alg-wc-ccf-datepicker.js
 *
 * @version 1.4.3
 * @since   1.0.0
 * @author  Algoritmika Ltd.
 */

jQuery( document ).ready( function() {
	/**
	 * Datepicker.
	 *
	 * @version 1.4.3
	 * @since   1.0.0
	 * @todo    (maybe) hide weekends with CSS: https://stackoverflow.com/questions/501943/can-the-jquery-ui-datepicker-be-made-to-disable-saturdays-and-sundays-and-holid
	 */
	jQuery( "input[display='date']" ).each( function() {
		var mindate = jQuery( this ).attr( "mindate" );
		if ( 'zero' === mindate ) {
			mindate = 0;
		}
		var maxdate = jQuery( this ).attr( "maxdate" );
		if ( 'zero' === maxdate ) {
			maxdate = 0;
		}
		var atts = {
			dateFormat:    jQuery( this ).attr( "dateformat" ),
			minDate:       mindate,
			maxDate:       maxdate,
			firstDay:      jQuery( this ).attr( "firstday" ),
			changeYear:    jQuery( this ).attr( "changeyear" ),
			yearRange:     jQuery( this ).attr( "yearrange" ),
			beforeShowDay: maybe_exclude_dates,
		};
		if ( 'time' === jQuery( this ).attr( "addon" ) ) {
			jQuery( this ).datetimepicker( atts );
		} else {
			jQuery( this ).datepicker( atts );
		}
		function maybe_exclude_dates( date ) {
			var exclude_days = jQuery( this ).attr( "excludedays" );
			if ( typeof exclude_days !== typeof undefined && false !== exclude_days ) {
				var day = date.getDay() + 1;
				for ( var i = 0; i < exclude_days.length; i++ ) {
					if ( day == exclude_days[i] ) {
						return [false];
					}
				}
			}
			var exclude_months = jQuery( this ).attr( "excludemonths" );
			if ( typeof exclude_months !== typeof undefined && false !== exclude_months ) {
				var month = date.getMonth() + 1;
				for ( var i = 0; i < exclude_months.length; i++ ) {
					if ( month == exclude_months[i] ) {
						return [false];
					}
				}
			}
			return [true];
		}
	} );
} );
