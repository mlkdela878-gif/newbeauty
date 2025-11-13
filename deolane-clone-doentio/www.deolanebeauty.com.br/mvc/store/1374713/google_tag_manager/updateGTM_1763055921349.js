	var updateData = {"visitorLoginState":"No","visitorId":"c2l89qr16h7bqankov6p3ralok","visitorSessionID":"c2l89qr16h7bqankov6p3ralok","visitorType":"new customer","visitorLifetimeValue":0};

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
