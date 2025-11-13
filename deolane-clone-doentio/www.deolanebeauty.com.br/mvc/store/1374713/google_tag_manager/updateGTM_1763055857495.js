	var updateData = {"visitorLoginState":"No","visitorId":"ud553nuva90o6tgtku01i74r86","visitorSessionID":"ud553nuva90o6tgtku01i74r86","visitorType":"new customer","visitorLifetimeValue":0};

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
