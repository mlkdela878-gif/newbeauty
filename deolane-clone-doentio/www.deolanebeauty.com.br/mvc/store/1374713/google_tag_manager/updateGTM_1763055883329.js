	var updateData = {"visitorLoginState":"No","visitorId":"og0sqju9me4kj0r23cqv9r455e","visitorSessionID":"og0sqju9me4kj0r23cqv9r455e","visitorType":"new customer","visitorLifetimeValue":0};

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
