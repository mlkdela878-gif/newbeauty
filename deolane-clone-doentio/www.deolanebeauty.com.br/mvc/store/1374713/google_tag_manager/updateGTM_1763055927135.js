	var updateData = {"visitorLoginState":"No","visitorId":"r1gjb6ka1ualpldepgcvcrq0ob","visitorSessionID":"r1gjb6ka1ualpldepgcvcrq0ob","visitorType":"new customer","visitorLifetimeValue":0};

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
