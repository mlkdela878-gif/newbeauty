	var updateData = {"visitorLoginState":"No","visitorId":"ts95k5mtkff0filt4muvh3hvqn","visitorSessionID":"ts95k5mtkff0filt4muvh3hvqn","visitorType":"new customer","visitorLifetimeValue":0};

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
