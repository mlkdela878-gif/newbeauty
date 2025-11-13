	var updateData = {"visitorLoginState":"No","visitorId":"49nohs5lvdak31s8ecgook21mt","visitorSessionID":"49nohs5lvdak31s8ecgook21mt","visitorType":"new customer","visitorLifetimeValue":0};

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
