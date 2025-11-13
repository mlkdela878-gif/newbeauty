	var updateData = {"visitorLoginState":"No","visitorId":"g8m27t4ba9kdkb59le1047d48e","visitorSessionID":"g8m27t4ba9kdkb59le1047d48e","visitorType":"new customer","visitorLifetimeValue":0};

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
