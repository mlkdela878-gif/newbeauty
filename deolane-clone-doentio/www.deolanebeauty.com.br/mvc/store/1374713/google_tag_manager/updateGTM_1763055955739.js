	var updateData = {"visitorLoginState":"No","visitorId":"6mgdiafn45d5lnmcjcjfrre2v1","visitorSessionID":"6mgdiafn45d5lnmcjcjfrre2v1","visitorType":"new customer","visitorLifetimeValue":0};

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
