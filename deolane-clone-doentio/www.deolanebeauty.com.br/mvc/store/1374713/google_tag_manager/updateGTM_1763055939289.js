	var updateData = {"visitorLoginState":"No","visitorId":"44idqc1klo4s66urffa9mjispt","visitorSessionID":"44idqc1klo4s66urffa9mjispt","visitorType":"new customer","visitorLifetimeValue":0};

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
