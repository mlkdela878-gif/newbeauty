	var updateData = {"visitorLoginState":"No","visitorId":"ipmccfs7khmp1t23k5971gnm39","visitorSessionID":"ipmccfs7khmp1t23k5971gnm39","visitorType":"new customer","visitorLifetimeValue":0};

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
