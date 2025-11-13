	var updateData = {"visitorLoginState":"No","visitorId":"jpumm3d6ruu6g4bl46m9bf7h7d","visitorSessionID":"jpumm3d6ruu6g4bl46m9bf7h7d","visitorType":"new customer","visitorLifetimeValue":0};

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
