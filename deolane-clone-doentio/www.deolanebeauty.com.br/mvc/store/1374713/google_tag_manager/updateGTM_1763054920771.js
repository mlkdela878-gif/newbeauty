	var updateData = {"visitorLoginState":"No","visitorId":"vmc63gf2n28lg0peokp9vnku3b","visitorSessionID":"vmc63gf2n28lg0peokp9vnku3b","visitorType":"new customer","visitorLifetimeValue":0};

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
