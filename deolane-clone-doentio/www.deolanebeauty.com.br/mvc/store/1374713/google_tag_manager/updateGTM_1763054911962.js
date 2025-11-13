	var updateData = {"visitorLoginState":"No","visitorId":"qrqqvlkvqdqcaq6n72nil40aa9","visitorSessionID":"qrqqvlkvqdqcaq6n72nil40aa9","visitorType":"new customer","visitorLifetimeValue":0};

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
