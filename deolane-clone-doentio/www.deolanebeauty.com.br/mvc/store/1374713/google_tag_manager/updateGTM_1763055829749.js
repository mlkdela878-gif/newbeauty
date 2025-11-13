	var updateData = {"visitorLoginState":"No","visitorId":"5vemgftncn9tqu63avno0b9ksg","visitorSessionID":"5vemgftncn9tqu63avno0b9ksg","visitorType":"new customer","visitorLifetimeValue":0};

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
