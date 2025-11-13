	var updateData = {"visitorLoginState":"No","visitorId":"te0lg21uv19kd9k3ne7m56f3mf","visitorSessionID":"te0lg21uv19kd9k3ne7m56f3mf","visitorType":"new customer","visitorLifetimeValue":0};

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
