	var updateData = {"visitorLoginState":"No","visitorId":"f1r7u3843674pl79vr8i98jnh7","visitorSessionID":"f1r7u3843674pl79vr8i98jnh7","visitorType":"new customer","visitorLifetimeValue":0};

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
