	var updateData = {"visitorLoginState":"No","visitorId":"t1bgiip5j8f0qv4iov7cqg765t","visitorSessionID":"t1bgiip5j8f0qv4iov7cqg765t","visitorType":"new customer","visitorLifetimeValue":0};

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
