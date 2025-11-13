	var updateData = {"visitorLoginState":"No","visitorId":"j7279jfacg8k9lap1gr5ik374s","visitorSessionID":"j7279jfacg8k9lap1gr5ik374s","visitorType":"new customer","visitorLifetimeValue":0};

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
