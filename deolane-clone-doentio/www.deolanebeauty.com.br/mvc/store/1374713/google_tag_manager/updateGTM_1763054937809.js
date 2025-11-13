	var updateData = {"visitorLoginState":"No","visitorId":"gjs8kdr6807njg4q664fhl2spq","visitorSessionID":"gjs8kdr6807njg4q664fhl2spq","visitorType":"new customer","visitorLifetimeValue":0};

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
