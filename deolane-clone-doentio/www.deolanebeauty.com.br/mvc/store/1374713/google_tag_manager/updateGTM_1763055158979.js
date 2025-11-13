	var updateData = {"visitorLoginState":"No","visitorId":"mntg9a4ld7gj7bo7anrapbs2pp","visitorSessionID":"mntg9a4ld7gj7bo7anrapbs2pp","visitorType":"new customer","visitorLifetimeValue":0};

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
