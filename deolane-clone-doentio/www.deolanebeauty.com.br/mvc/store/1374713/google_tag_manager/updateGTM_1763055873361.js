	var updateData = {"visitorLoginState":"No","visitorId":"mhtibagla4i6o46eq6ajm3onem","visitorSessionID":"mhtibagla4i6o46eq6ajm3onem","visitorType":"new customer","visitorLifetimeValue":0};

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
