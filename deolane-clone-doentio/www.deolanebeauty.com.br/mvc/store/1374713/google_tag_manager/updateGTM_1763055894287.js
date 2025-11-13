	var updateData = {"visitorLoginState":"No","visitorId":"ou05cfbo6s8ba364mbkqds4so2","visitorSessionID":"ou05cfbo6s8ba364mbkqds4so2","visitorType":"new customer","visitorLifetimeValue":0};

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
