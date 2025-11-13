	var updateData = {"visitorLoginState":"No","visitorId":"oh51rvsah0g7b5eau8vvvavo6t","visitorSessionID":"oh51rvsah0g7b5eau8vvvavo6t","visitorType":"new customer","visitorLifetimeValue":0};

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
