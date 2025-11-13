	var updateData = {"visitorLoginState":"No","visitorId":"mb0n3jep3f3in5ep9i7i4kgstp","visitorSessionID":"mb0n3jep3f3in5ep9i7i4kgstp","visitorType":"new customer","visitorLifetimeValue":0};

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
