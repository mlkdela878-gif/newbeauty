	var updateData = {"visitorLoginState":"No","visitorId":"afd249tqbfrmlc7d9b544hrc3n","visitorSessionID":"afd249tqbfrmlc7d9b544hrc3n","visitorType":"new customer","visitorLifetimeValue":0};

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
