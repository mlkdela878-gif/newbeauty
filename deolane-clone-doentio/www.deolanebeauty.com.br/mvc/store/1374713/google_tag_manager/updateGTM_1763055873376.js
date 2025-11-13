	var updateData = {"visitorLoginState":"No","visitorId":"63j7hlfn4lc4joagbp8r55jdp2","visitorSessionID":"63j7hlfn4lc4joagbp8r55jdp2","visitorType":"new customer","visitorLifetimeValue":0};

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
