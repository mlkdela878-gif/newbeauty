	var updateData = {"visitorLoginState":"No","visitorId":"q5grs7ki7b9agqf1o942ck1tek","visitorSessionID":"q5grs7ki7b9agqf1o942ck1tek","visitorType":"new customer","visitorLifetimeValue":0};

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
