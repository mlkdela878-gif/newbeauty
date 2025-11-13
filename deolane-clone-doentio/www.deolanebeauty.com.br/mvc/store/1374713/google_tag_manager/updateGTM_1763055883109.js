	var updateData = {"visitorLoginState":"No","visitorId":"caom8bbsc5i6fiffqo1glalo35","visitorSessionID":"caom8bbsc5i6fiffqo1glalo35","visitorType":"new customer","visitorLifetimeValue":0};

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
