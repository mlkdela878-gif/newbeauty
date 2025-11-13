	var updateData = {"visitorLoginState":"No","visitorId":"tnefj70pch2ah7gqainl4quct2","visitorSessionID":"tnefj70pch2ah7gqainl4quct2","visitorType":"new customer","visitorLifetimeValue":0};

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
