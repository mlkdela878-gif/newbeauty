	var updateData = {"visitorLoginState":"No","visitorId":"up7mkfic0mcqmblgde38v1utf9","visitorSessionID":"up7mkfic0mcqmblgde38v1utf9","visitorType":"new customer","visitorLifetimeValue":0};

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
