	var updateData = {"visitorLoginState":"No","visitorId":"32a5kml7lg87evemps15udpbr6","visitorSessionID":"32a5kml7lg87evemps15udpbr6","visitorType":"new customer","visitorLifetimeValue":0};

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
