	var updateData = {"visitorLoginState":"No","visitorId":"su9oo3ahpcupal2jjmt7i0ainu","visitorSessionID":"su9oo3ahpcupal2jjmt7i0ainu","visitorType":"new customer","visitorLifetimeValue":0};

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
