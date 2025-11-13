	var updateData = {"visitorLoginState":"No","visitorId":"oqrc4phmgom20lf7a3opooj868","visitorSessionID":"oqrc4phmgom20lf7a3opooj868","visitorType":"new customer","visitorLifetimeValue":0};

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
