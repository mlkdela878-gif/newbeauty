	var updateData = {"visitorLoginState":"No","visitorId":"9tgpo7bdee4ia87hjigckbrmgv","visitorSessionID":"9tgpo7bdee4ia87hjigckbrmgv","visitorType":"new customer","visitorLifetimeValue":0};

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
