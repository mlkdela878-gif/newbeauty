	var updateData = {"visitorLoginState":"No","visitorId":"v0pmqsg71k7p6s6fop0akuv8qs","visitorSessionID":"v0pmqsg71k7p6s6fop0akuv8qs","visitorType":"new customer","visitorLifetimeValue":0};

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
