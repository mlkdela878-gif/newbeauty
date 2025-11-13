	var updateData = {"visitorLoginState":"No","visitorId":"2g2dg0rb9qptu8061kri0dekht","visitorSessionID":"2g2dg0rb9qptu8061kri0dekht","visitorType":"new customer","visitorLifetimeValue":0};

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
