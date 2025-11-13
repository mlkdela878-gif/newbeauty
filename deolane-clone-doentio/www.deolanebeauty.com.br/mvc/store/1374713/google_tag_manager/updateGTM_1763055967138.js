	var updateData = {"visitorLoginState":"No","visitorId":"5lsm9i30jq89vajf5951b3j43i","visitorSessionID":"5lsm9i30jq89vajf5951b3j43i","visitorType":"new customer","visitorLifetimeValue":0};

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
