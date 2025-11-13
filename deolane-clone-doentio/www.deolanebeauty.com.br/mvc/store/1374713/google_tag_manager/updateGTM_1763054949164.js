	var updateData = {"visitorLoginState":"No","visitorId":"cu9ihjfb6eadm4fogksvo90ncu","visitorSessionID":"cu9ihjfb6eadm4fogksvo90ncu","visitorType":"new customer","visitorLifetimeValue":0};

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
