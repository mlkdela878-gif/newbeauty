	var updateData = {"visitorLoginState":"No","visitorId":"kpo39p0ea0al8vacvn3i3f5snd","visitorSessionID":"kpo39p0ea0al8vacvn3i3f5snd","visitorType":"new customer","visitorLifetimeValue":0};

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
