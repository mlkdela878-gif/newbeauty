	var updateData = {"visitorLoginState":"No","visitorId":"2hqv05smanqnr87jgod3hk5gnb","visitorSessionID":"2hqv05smanqnr87jgod3hk5gnb","visitorType":"new customer","visitorLifetimeValue":0};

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
