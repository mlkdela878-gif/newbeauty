	var updateData = {"visitorLoginState":"No","visitorId":"3o1nql5j0bjhm48nv2u88cso2l","visitorSessionID":"3o1nql5j0bjhm48nv2u88cso2l","visitorType":"new customer","visitorLifetimeValue":0};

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
