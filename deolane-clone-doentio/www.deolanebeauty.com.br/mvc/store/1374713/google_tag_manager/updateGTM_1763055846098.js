	var updateData = {"visitorLoginState":"No","visitorId":"r2pv4au9b94m9tbp1g9v6i59bk","visitorSessionID":"r2pv4au9b94m9tbp1g9v6i59bk","visitorType":"new customer","visitorLifetimeValue":0};

window.onload = function() {
	var eventObj = {
	"event": "tray.updateGTM"
	};
	updateData = jQuery.extend(updateData, {
		"siteSearchFrom": document.referrer
	});
	dataLayer.push(jQuery.extend(eventObj, updateData));

	console.info('[DataLayer] UpdateGTM executed.')
};
