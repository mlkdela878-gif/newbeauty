	var updateData = {"visitorLoginState":"No","visitorId":"07b9na81c0eojdhbq962goboup","visitorSessionID":"07b9na81c0eojdhbq962goboup","visitorType":"new customer","visitorLifetimeValue":0};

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
