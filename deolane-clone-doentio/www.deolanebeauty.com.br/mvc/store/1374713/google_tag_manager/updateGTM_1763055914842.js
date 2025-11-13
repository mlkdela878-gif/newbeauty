	var updateData = {"visitorLoginState":"No","visitorId":"ajerq2o0qo7joskqal5tl7g2i5","visitorSessionID":"ajerq2o0qo7joskqal5tl7g2i5","visitorType":"new customer","visitorLifetimeValue":0};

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
