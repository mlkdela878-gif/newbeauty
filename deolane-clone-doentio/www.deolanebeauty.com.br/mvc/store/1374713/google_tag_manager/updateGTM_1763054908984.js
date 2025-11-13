	var updateData = {"visitorLoginState":"No","visitorId":"5vju6549bnbufbv04nrnogsdqk","visitorSessionID":"5vju6549bnbufbv04nrnogsdqk","visitorType":"new customer","visitorLifetimeValue":0};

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
