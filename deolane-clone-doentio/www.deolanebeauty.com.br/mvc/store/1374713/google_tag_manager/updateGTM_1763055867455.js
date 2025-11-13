	var updateData = {"visitorLoginState":"No","visitorId":"qabqt2fc1rukd8mgbc5efnh9vk","visitorSessionID":"qabqt2fc1rukd8mgbc5efnh9vk","visitorType":"new customer","visitorLifetimeValue":0};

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
