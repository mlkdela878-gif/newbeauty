	var updateData = {"visitorLoginState":"No","visitorId":"qr5nd270khatfp9r23460rjoik","visitorSessionID":"qr5nd270khatfp9r23460rjoik","visitorType":"new customer","visitorLifetimeValue":0};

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
