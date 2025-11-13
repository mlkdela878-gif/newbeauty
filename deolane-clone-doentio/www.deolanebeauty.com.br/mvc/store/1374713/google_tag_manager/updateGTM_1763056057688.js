	var updateData = {"visitorLoginState":"No","visitorId":"n5ikmv1vakhk5ks5mop3uvvrq3","visitorSessionID":"n5ikmv1vakhk5ks5mop3uvvrq3","visitorType":"new customer","visitorLifetimeValue":0};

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
