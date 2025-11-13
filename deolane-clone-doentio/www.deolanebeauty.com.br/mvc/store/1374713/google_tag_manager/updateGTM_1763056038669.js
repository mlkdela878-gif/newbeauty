	var updateData = {"visitorLoginState":"No","visitorId":"vk4hh2u4fsjsnk1e5bvmg1lpi7","visitorSessionID":"vk4hh2u4fsjsnk1e5bvmg1lpi7","visitorType":"new customer","visitorLifetimeValue":0};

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
