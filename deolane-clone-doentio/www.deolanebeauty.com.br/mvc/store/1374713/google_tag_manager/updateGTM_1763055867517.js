	var updateData = {"visitorLoginState":"No","visitorId":"s1n7ph4hervljadliu1u09o7s1","visitorSessionID":"s1n7ph4hervljadliu1u09o7s1","visitorType":"new customer","visitorLifetimeValue":0};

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
