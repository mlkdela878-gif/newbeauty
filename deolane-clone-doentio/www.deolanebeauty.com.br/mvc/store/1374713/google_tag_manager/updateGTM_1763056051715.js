	var updateData = {"visitorLoginState":"No","visitorId":"8pkt5hiqdpk63mljmrpa77c5hh","visitorSessionID":"8pkt5hiqdpk63mljmrpa77c5hh","visitorType":"new customer","visitorLifetimeValue":0};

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
