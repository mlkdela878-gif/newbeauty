	var updateData = {"visitorLoginState":"No","visitorId":"e9492joleva7551st8tv3nqsdp","visitorSessionID":"e9492joleva7551st8tv3nqsdp","visitorType":"new customer","visitorLifetimeValue":0};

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
