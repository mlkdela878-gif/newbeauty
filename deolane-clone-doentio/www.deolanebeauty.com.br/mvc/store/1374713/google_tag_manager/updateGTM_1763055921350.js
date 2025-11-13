	var updateData = {"visitorLoginState":"No","visitorId":"j8geqr1clbobl84renj1lma5gt","visitorSessionID":"j8geqr1clbobl84renj1lma5gt","visitorType":"new customer","visitorLifetimeValue":0};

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
