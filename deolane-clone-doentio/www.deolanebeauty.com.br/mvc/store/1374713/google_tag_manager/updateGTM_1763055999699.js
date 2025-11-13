	var updateData = {"visitorLoginState":"No","visitorId":"2g1ssk560fa2i4hfed8eu9ri6j","visitorSessionID":"2g1ssk560fa2i4hfed8eu9ri6j","visitorType":"new customer","visitorLifetimeValue":0};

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
