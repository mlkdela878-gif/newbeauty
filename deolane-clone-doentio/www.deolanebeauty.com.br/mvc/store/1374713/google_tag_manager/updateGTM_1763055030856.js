	var updateData = {"visitorLoginState":"No","visitorId":"r8hvpf07p17qvpku0k5orb8cue","visitorSessionID":"r8hvpf07p17qvpku0k5orb8cue","visitorType":"new customer","visitorLifetimeValue":0};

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
