	var updateData = {"visitorLoginState":"No","visitorId":"lmoq7qr740kn06o8jmtndrj40d","visitorSessionID":"lmoq7qr740kn06o8jmtndrj40d","visitorType":"new customer","visitorLifetimeValue":0};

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
