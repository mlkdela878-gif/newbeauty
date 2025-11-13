	var updateData = {"visitorLoginState":"No","visitorId":"peb0n7authqaqfgrt3ih5pkabv","visitorSessionID":"peb0n7authqaqfgrt3ih5pkabv","visitorType":"new customer","visitorLifetimeValue":0};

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
