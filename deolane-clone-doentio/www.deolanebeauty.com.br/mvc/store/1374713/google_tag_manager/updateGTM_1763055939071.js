	var updateData = {"visitorLoginState":"No","visitorId":"nlqfm67498rl9kibeiacgobdvi","visitorSessionID":"nlqfm67498rl9kibeiacgobdvi","visitorType":"new customer","visitorLifetimeValue":0};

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
