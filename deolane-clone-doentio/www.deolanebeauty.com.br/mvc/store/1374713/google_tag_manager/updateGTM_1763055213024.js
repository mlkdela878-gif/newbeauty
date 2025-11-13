	var updateData = {"visitorLoginState":"No","visitorId":"bqgdn7dt5n62tm4u1v5meiea66","visitorSessionID":"bqgdn7dt5n62tm4u1v5meiea66","visitorType":"new customer","visitorLifetimeValue":0};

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
