	var updateData = {"visitorLoginState":"No","visitorId":"kq048jgj41ar3vgj4e8tgqcujg","visitorSessionID":"kq048jgj41ar3vgj4e8tgqcujg","visitorType":"new customer","visitorLifetimeValue":0};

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
