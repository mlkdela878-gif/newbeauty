	var updateData = {"visitorLoginState":"No","visitorId":"37lugbv38k4st80j8sl7lg802e","visitorSessionID":"37lugbv38k4st80j8sl7lg802e","visitorType":"new customer","visitorLifetimeValue":0};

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
