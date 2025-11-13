	var updateData = {"visitorLoginState":"No","visitorId":"j3vkbvjcvnqppuqgk1q9a5fj0f","visitorSessionID":"j3vkbvjcvnqppuqgk1q9a5fj0f","visitorType":"new customer","visitorLifetimeValue":0};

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
