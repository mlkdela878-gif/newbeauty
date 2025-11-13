	var updateData = {"visitorLoginState":"No","visitorId":"2r6r9slsrsbakpmn6mva9nojlp","visitorSessionID":"2r6r9slsrsbakpmn6mva9nojlp","visitorType":"new customer","visitorLifetimeValue":0};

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
