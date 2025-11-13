	var updateData = {"visitorLoginState":"No","visitorId":"28pim0noh07f01ce8vvpsr1s04","visitorSessionID":"28pim0noh07f01ce8vvpsr1s04","visitorType":"new customer","visitorLifetimeValue":0};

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
