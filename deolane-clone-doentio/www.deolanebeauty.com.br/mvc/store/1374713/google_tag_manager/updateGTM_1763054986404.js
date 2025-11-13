	var updateData = {"visitorLoginState":"No","visitorId":"eifimj8gq6ks4pkijq01q1u8hd","visitorSessionID":"eifimj8gq6ks4pkijq01q1u8hd","visitorType":"new customer","visitorLifetimeValue":0};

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
