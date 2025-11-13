	var updateData = {"visitorLoginState":"No","visitorId":"u5h79def9c546sv7ktr2e017jl","visitorSessionID":"u5h79def9c546sv7ktr2e017jl","visitorType":"new customer","visitorLifetimeValue":0};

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
