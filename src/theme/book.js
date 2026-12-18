"use strict";

// Fix back button cache problem
window.onunload = function () {};

// Syntax highlighting Configuration
const bdscriptFunctions = [
	"$abbreviateNumber $abs $activeThreads $addActionRow $addAppEmoji $addAttachment $addAutoModAction $addAutoModKeyword",
	"$addButtonCV2 $addButton $addChannelSelect $addCheckboxGroupOption $addCheckboxGroup $addCheckbox $addCmdReactions $addContainer",
	"$addEmoji $addField $addFileUpload $addFile $addForumTag $addImageUpload $addLabel $addMediaGalleryItem",
	"$addMediaGallery $addMentionableSelect $addMessageReactions $addMessageSticker $addPollAnswer $addRadioGroupOption $addRadioGroup $addReactions",
	"$addRoleSelect $addSection $addSelectDefaultValue $addSelectMenuOption $addSeparator $addSoundboardSound $addSticker $addStringSelectOption",
	"$addStringSelect $addTextDisplay $addTextInput $addThumbnail $addTimestamp $addUserSelect $afkChannelID $afkTimeout",
	"$aiAgent $aiDecideWithCtx $aiDecide $aiQuota $aiWithCtx $ai $allMembersCount $allowMention",
	"$allowRoleMentions $allowUserMentions $alternativeParsing $and $appEmoji $appendOptionSuggestion $archivedThreads $argCount",
	"$argsCheck $async $auditLog $authorAvatar $authorID $authorIcon $authorOfMessage $authorURL",
	"$author $autoCompleteOptionName $autoCompleteOptionValue $autoModExempt $autoModRules $average $awaitFunc $awaitReactions",
	"$await $ban $banCount $banID $bitwise $blackListIDs $blackListRolesIDs $blackListRoles",
	"$blackListServers $blackListUsers $boostCount $boostLevel $boosterRoleID $botCommands $botCount $botID",
	"$botLeave $botListDescription $botListHide $botNode $botOwnerID $botTyping $bulkBan $bulkUnban",
	"$byteCount $c $calculate $calendarWeek $canvasAttach $canvasAvatar $canvasBlur $canvasCircle",
	"$canvasCreate $canvasEmoji $canvasGradient $canvasImage $canvasLine $canvasMeasureText $canvasProgressBar $canvasRect",
	"$canvasText $canvasWrapText $catch $categoryChannels $categoryCount $categoryID $ceil $changeCooldownTime",
	"$changeUsernameWithID $changeUsername $channelCount $channelData $channelExists $channelID $channelIDFromName $channelInvites",
	"$channelName $channelNames $channelPerms $channelPosition $channelSendMessage $channelTopic $channelType $channelWebhooks",
	"$charCount $checkChannelPerms $checkCondition $checkContains $checkUserChannelPerms $checkUserPerms $clamp $clear",
	"$clearReactions $cloneChannel $closeTicket $colorRole $color $commandFolder $commandName $commandTrigger",
	"$commandsCount $consumeEntitlement $containerSuppressErrors $convertBase $cooldown $cosine $createAutoModRule $createChannel",
	"$createEvent $createInvite $createRole $creationDate $cropText $customEmoji $customID $customImageCount",
	"$customImageExists $customImageURL $customImage $date $day $defer $deleteAppEmoji $deleteAutoModRule",
	"$deleteChannelPerms $deleteChannelsByName $deleteChannels $deleteCustomImage $deleteEmojis $deleteEvent $deleteFollowUp $deleteForumTag",
	"$deleteIn $deleteIntegration $deleteInvite $deleteMessage $deleteMessages $deleteRole $deleteSoundboardSound $deleteStickers",
	"$deletecommand $description $disableInnerSpaceRemoval $disableSpecialEscaping $disconnectMember $discriminator $displayName $divide",
	"$dm $dmChannelID $editButton $editChannelPerms $editComponents $editEmbedIn $editFollowUp $editIn",
	"$editMessage $editSelectMenuOption $editSelectMenu $editSplitText $editThread $else $elseif $embedSuppressErrors",
	"$embeddedURL $emojiData $emojiExists $emojiName $emojisFromMessage $emoteCount $enableDecimals $enabled",
	"$endPoll $endStage $endasync $endif $endsWith $endtry $ephemeral $error",
	"$eval $eventData $eventUsers $executionTime $factorial $findChannel $findGuild $findNumbers",
	"$findRole $findUser $floor $followChannel $followUp $footerIcon $footer $formatDuration",
	"$forumTags $forwardMessage $gcd $getAttachments $getBanReason $getBotInvite $getChannelSelectChannelCount $getChannelSelectChannelID",
	"$getChannelSelectChannelIDs $getChannelVar $getCooldown $getCreationDateTimestamp $getCustomStatus $getEmbedData $getInviteInfo $getLeaderboardPosition",
	"$getLeaderboardValue $getMentionableSelectUserCount $getMentionableSelectUserID $getMentionableSelectUserIDs $getMessage $getMessages $getReactions $getRoleColor",
	"$getRoleSelectRoleCount $getRoleSelectRoleID $getRoleSelectRoleIDs $getServerInvite $getServerVar $getSlowmode $getStringSelectCount $getStringSelectValue",
	"$getStringSelectValues $getTextSplitIndex $getTextSplitLength $getTimestamp $getUserSelectUserCount $getUserSelectUserID $getUserSelectUserIDs $getUserStatus",
	"$getUserVar $getVar $giveRole $globalCooldown $globalUserLeaderboard $guildBanner $guildExists $guildID",
	"$hasAllRoles $hasAnyRole $hasEntitlement $hasRole $highestRole $highestRoleWithPerms $hostingExpireTime $hour",
	"$httpAddHeader $httpDelete $httpGetHeader $httpGet $httpPatch $httpPost $httpPut $httpRemoveHeader",
	"$httpResult $httpStatus $hypesquad $if $ignoreChannels $ignoreLinks $ignoreTriggerCase $image",
	"$inputValues $input $integrations $interactionData $inviteToSpeak $isAdmin $isBanned $isBoolean",
	"$isBooster $isBot $isEmojiAnimated $isHoisted $isInteger $isMentionable $isMentioned $isMessageEdited",
	"$isNSFW $isNumber $isPrime $isSlash $isTicket $isTimedOut $isUserDMEnabled $isValidHex",
	"$joinSplitText $joinThread $jsonArrayAppendJSON $jsonArrayAppend $jsonArrayCount $jsonArrayFindIndex $jsonArrayFind $jsonArrayIndex",
	"$jsonArrayPop $jsonArrayRemove $jsonArrayReverse $jsonArrayShift $jsonArraySort $jsonArraySum $jsonArrayUnshiftJSON $jsonArrayUnshift",
	"$jsonArrayUpdateJSON $jsonArrayUpdate $jsonArrayUpsert $jsonArray $jsonClear $jsonExists $jsonJoinArray $jsonKeys",
	"$jsonParse $jsonPretty $jsonSetJSON $jsonSetString $jsonSet $jsonStringify $jsonUnset $json",
	"$kick $kickMention $lastMessageID $lastPinTimestamp $lcm $leaveThread $linesCount $listBans",
	"$listBoosters $listBots $listSlashCommands $listSum $listTimedOut $listVar $logQuota $log",
	"$logarithm $lowestRole $lowestRoleWithPerms $mathConstant $max $median $memberData $membersCount",
	"$mentionedChannels $mentionedRoles $mentioned $message $messageEditedTimestamp $messageID $min $minute",
	"$modifyBotMember $modifyChannelPerms $modifyChannel $modifyEmoji $modifyEvent $modifyForum $modifyOnboarding $modifyRolePerms",
	"$modifyRole $modifyServer $modifySticker $modifyVoiceChannel $modifyWelcomeScreen $modulo $month $moveMember",
	"$multi $mute $newAutoModRule $newModal $newPoll $newSelectMenu $newTicket $nickname",
	"$noMentionMessage $nodeVersion $nomention $numberSeparator $onboarding $onlyAdmin $onlyBotChannelPerms $onlyBotPerms",
	"$onlyForCategories $onlyForChannels $onlyForIDs $onlyForRoleIDs $onlyForRoles $onlyForServers $onlyForUsers $onlyIfMessageContains",
	"$onlyIf $onlyNSFW $onlyPerms $optOff $or $parentID $parseDate $pauseDMs",
	"$pauseInvites $percentage $pinMessage $ping $pinnedMessages $pollResult $pollVoters $pow",
	"$premiumExpireTime $progressBar $pruneCount $prune $publishMessage $random $randomCategoryID $randomChannelID",
	"$randomGuildID $randomInt $randomMention $randomRoleID $randomString $randomText $randomUser $randomUserID",
	"$randomWeighted $reactionCount $registerGuildCommands $removeAllComponents $removeButtons $removeComponent $removeContains $removeEmoji",
	"$removeLinks $removeSplitTextElement $removeUserReaction $repeatMessage $replaceText $repliedMessageID $reply $replyIn",
	"$resetChannelVar $resetServerVar $resetUserVar $responseMode $reverseText $roleCount $roleData $roleExists",
	"$roleGradient $roleGrant $roleID $roleIcon $roleInfo $roleMembersList $roleName $roleNames",
	"$rolePerms $rolePosition $romanNumeral $round $rulesChannelID $saveUploadedImage $scriptLanguage $searchMembers",
	"$searchMessages $second $sendComponents $sendEmbedMessage $sendMessage $sendNotification $sendWebhookComponents $serverChannelExists",
	"$serverCooldown $serverCount $serverData $serverDeafen $serverDescription $serverEmojis $serverEvents $serverIcon",
	"$serverInfo $serverInvites $serverLeaderboard $serverMute $serverName $serverNames $serverOwner $serverRegion",
	"$serverStickers $serverVerificationLvl $serverWidget $setBotStatus $setChannelVar $setMemberFlags $setPostTags $setRolePosition",
	"$setServerVar $setUserRoles $setUserVar $setVar $setVoiceStatus $shardID $sign $silent",
	"$sine $skus $slashCommandDescription $slashCommandsCount $slashID $slowmode $sort $soundboardSounds",
	"$splitText $sqrt $stageTopic $startForumPost $startStage $startThread $startsWith $stickerData",
	"$stop $sub $sum $suppressEmbeds $suppressErrorLogging $suppressErrors $systemChannelID $takeRole",
	"$tangent $textSplit $threadAddMember $threadMembers $threadMessageCount $threadRemoveMember $threadUserCount $thumbnail",
	"$time $timeout $title $toLowercase $toOrdinal $toTitleCase $toUppercase $triggerData",
	"$trimContent $trimSpace $truncate $try $tts $unban $unbanAll $unbanID",
	"$unescape $unmute $unpinMessage $unregisterGuildCommands $untimeout $uptime $url $useChannel",
	"$usedEmoji $userAvatar $userBadges $userBannerColor $userBanner $userData $userEntitlements $userExists",
	"$userID $userInfo $userJoinedDiscord $userJoined $userLeaderboard $userPerms $userReacted $userRoles",
	"$userServerAvatar $username $varExistError $varExists $var $variablesCount $voiceChannelID $voiceDeafenAll",
	"$voiceKickAll $voiceMembers $voiceMoveAll $voiceMuteAll $voicePullAll $voiceUndeafenAll $voiceUnmuteAll $voiceUserCount",
	"$voiceUserLimit $webhookAvatarURL $webhookColor $webhookContent $webhookCreate $webhookDeleteMessage $webhookDelete $webhookDescription",
	"$webhookEditMessage $webhookFooter $webhookModify $webhookSend $webhookTitle $webhookUsername $weekday $welcomeScreen",
	"$year",
].join(" ");
const bdscriptFunctionNames = new Set(bdscriptFunctions.split(/\s+/));

hljs.registerLanguage("bdscript", () => ({
	case_insensitive: false,
	lexemes: /\$[A-Za-z][A-Za-z0-9_]*/,
	keywords: { built_in: bdscriptFunctions },
}));

hljs.configure({
	tabReplace: "    ", // 4 spaces
	languages: [], // Languages used for auto-detection
});

document.querySelectorAll("code").forEach((block) => {
	const tokens = block.textContent.match(/\$[A-Za-z][A-Za-z0-9_]*/g) || [];
	if (tokens.some((token) => bdscriptFunctionNames.has(token))) {
		block.classList.add("language-bdscript");
	}
	hljs.highlightBlock(block);
	block.classList.add("hljs");
});

if (window.playground_copyable) {
	document.querySelectorAll("pre code").forEach((block) => {
		const pre_block = block.parentNode;
		if (!pre_block.classList.contains("playground")) {
			let buttons = pre_block.querySelector(".buttons");
			if (!buttons) {
				buttons = document.createElement("div");
				buttons.className = "buttons";
				pre_block.insertBefore(buttons, pre_block.firstChild);
			}

			const clipButton = document.createElement("button");
			clipButton.className = "fa fa-regular fa-paste clip-button";
			clipButton.title = "Copy";
			clipButton.setAttribute("aria-label", clipButton.title);
			const tooltipEl = document.createElement('i');
			tooltipEl.className = 'tooltiptext';
			clipButton.appendChild(tooltipEl);

			const wrapButton = document.createElement("button");
			wrapButton.className = "fa fa-solid fa-paragraph wrap-button";
			wrapButton.title = "Wrap code";
			wrapButton.setAttribute("aria-label", wrapButton.title);

			const syntaxButton = document.createElement("button");
			syntaxButton.className = "fa fa-header syntax-button";
			syntaxButton.title = "Highlighting";
			syntaxButton.setAttribute("aria-label", syntaxButton.title);

			buttons.insertBefore(clipButton, buttons.firstChild);
			buttons.insertBefore(wrapButton, buttons.firstChild);
			buttons.insertBefore(syntaxButton, buttons.firstChild);
		}
	});
}

(function sidebar() {
	var body = document.querySelector("body");
	var sidebar = document.getElementById("sidebar");
	var sidebarLinks = document.querySelectorAll("#sidebar a");
	var sidebarToggleButton = document.getElementById("sidebar-toggle");
	var sidebarResizeHandle = document.getElementById("sidebar-resize-handle");
	var firstContact = null;

	function showSidebar() {
		body.classList.remove("sidebar-hidden");
		body.classList.add("sidebar-visible");
		Array.from(sidebarLinks).forEach(function (link) {
			link.setAttribute("tabIndex", 0);
		});
		sidebarToggleButton.setAttribute("aria-expanded", true);
		sidebar.setAttribute("aria-hidden", false);
		try {
			localStorage.setItem("mdbook-sidebar", "visible");
		} catch (e) {}
	}

	function hideSidebar() {
		body.classList.remove("sidebar-visible");
		body.classList.add("sidebar-hidden");
		Array.from(sidebarLinks).forEach(function (link) {
			link.setAttribute("tabIndex", -1);
		});
		sidebarToggleButton.setAttribute("aria-expanded", false);
		sidebar.setAttribute("aria-hidden", true);
		try {
			localStorage.setItem("mdbook-sidebar", "hidden");
		} catch (e) {}
	}

	// Toggle sidebar
	sidebarToggleButton.addEventListener("click", function sidebarToggle() {
		if (body.classList.contains("sidebar-hidden")) {
			var current_width = parseInt(
				document.documentElement.style.getPropertyValue(
					"--sidebar-width"
				),
				10
			);
			if (current_width < 150) {
				document.documentElement.style.setProperty(
					"--sidebar-width",
					"150px"
				);
			}
			showSidebar();
		} else if (body.classList.contains("sidebar-visible")) {
			hideSidebar();
		} else {
			if (getComputedStyle(sidebar)["transform"] === "none") {
				hideSidebar();
			} else {
				showSidebar();
			}
		}
	});

	sidebarResizeHandle.addEventListener("mousedown", initResize, false);

	function initResize(e) {
		window.addEventListener("mousemove", resize, false);
		window.addEventListener("mouseup", stopResize, false);
		body.classList.add("sidebar-resizing");
	}
	function resize(e) {
		var pos = e.clientX - sidebar.offsetLeft;
		if (pos < 20) {
			hideSidebar();
		} else {
			if (body.classList.contains("sidebar-hidden")) {
				showSidebar();
			}
			pos = Math.min(pos, window.innerWidth - 100);
			document.documentElement.style.setProperty(
				"--sidebar-width",
				pos + "px"
			);
		}
	}
	//on mouseup remove windows functions mousemove & mouseup
	function stopResize(e) {
		body.classList.remove("sidebar-resizing");
		window.removeEventListener("mousemove", resize, false);
		window.removeEventListener("mouseup", stopResize, false);
	}

	document.addEventListener(
		"touchstart",
		function (e) {
			firstContact = {
				x: e.touches[0].clientX,
				time: Date.now(),
			};
		},
		{ passive: true }
	);

	document.addEventListener(
		"touchmove",
		function (e) {
			if (!firstContact) return;

			var curX = e.touches[0].clientX;
			var xDiff = curX - firstContact.x,
				tDiff = Date.now() - firstContact.time;

			if (tDiff < 250 && Math.abs(xDiff) >= 150) {
				if (
					xDiff >= 0 &&
					firstContact.x <
						Math.min(document.body.clientWidth * 0.25, 300)
				)
					showSidebar();
				else if (xDiff < 0 && curX < 300) hideSidebar();

				firstContact = null;
			}
		},
		{ passive: true }
	);
})();

(function chapterNavigation() {
	document.addEventListener("keydown", function (e) {
		if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) {
			return;
		}
		if (window.search && window.search.hasFocus()) {
			return;
		}
		var html = document.querySelector("html");

		function next() {
			var nextButton = document.querySelector(".nav-chapters.next");
			if (nextButton) {
				window.location.href = nextButton.href;
			}
		}
		function prev() {
			var previousButton = document.querySelector(
				".nav-chapters.previous"
			);
			if (previousButton) {
				window.location.href = previousButton.href;
			}
		}
		switch (e.key) {
			case "ArrowRight":
				e.preventDefault();
				if (html.dir == "rtl") {
					prev();
				} else {
					next();
				}
				break;
			case "ArrowLeft":
				e.preventDefault();
				if (html.dir == "rtl") {
					next();
				} else {
					prev();
				}
				break;
		}
	});
})();

(function clipboard() {
	const clipButtons = document.querySelectorAll(".clip-button");

	function hideTooltip(elem) {
		elem.firstChild.textContent = "";
		elem.className = "fa far fa-clipboard clip-button";
	}

	function showTooltip(elem, msg) {
		elem.firstChild.textContent = msg;
		elem.className = "fa far fa-clipboard tooltipped";
	}

	const clipboardSnippets = new ClipboardJS(".clip-button", {
		text: (trigger) => {
			hideTooltip(trigger);
			const playground = trigger.closest("pre");
			return playground.querySelector("code").textContent;
		},
	});

	clipButtons.forEach((clipButton) => {
		clipButton.addEventListener("mouseout", (e) => {
			hideTooltip(e.currentTarget);
		});
	});

	clipboardSnippets.on("success", (e) => {
		e.clearSelection();
		showTooltip(e.trigger, "Copied!");
	});

	clipboardSnippets.on("error", (e) => {
		showTooltip(e.trigger, "Clipboard error!");
	});
})();

(function wrap() {
	const wrapButtons = document.querySelectorAll(".wrap-button");
	wrapButtons.forEach((button) => {
		button.addEventListener("click", (e) => {
			const playground = button.closest("pre");
			const codeBlock = playground.querySelector("code");
			if (codeBlock.style.whiteSpace == "pre-wrap") {
				codeBlock.style.whiteSpace = "pre";
			} else {
				codeBlock.style.whiteSpace = "pre-wrap";
			}
		});
	});
})();

(function syntax() {
	const syntaxButtons = document.querySelectorAll(".syntax-button");
	syntaxButtons.forEach((hgButton) => {
		hgButton.addEventListener("click", (e) => {
			const playground = hgButton.closest("pre");
			const codeBlock = playground.querySelector("code");
			const spans = codeBlock.querySelectorAll("span");
			spans.forEach((span) => {
				span.classList.toggle("nostyle");
			});
		});
	});
})();

(function scrollToTop() {
	const menuTitle = document.querySelector(".menu-title");

	menuTitle.addEventListener("click", () => {
		document.scrollingElement.scrollTo({ top: 0, behavior: "smooth" });
	});
})();

// Make entire category headers clickable to expand/collapse
(function expandableChapters() {
	const observer = new MutationObserver(function(mutations, obs) {
		const sidebar = document.querySelector('.sidebar-scrollbox');
		if (sidebar && sidebar.children.length > 0) {
			setupExpandableChapters();
			obs.disconnect();
		}
	});

	observer.observe(document.body, {
		childList: true,
		subtree: true
	});

	setupExpandableChapters();

	function setupExpandableChapters() {
		const toggleButtons = document.querySelectorAll('.chapter li > a.toggle');

		toggleButtons.forEach(function(toggle) {
			const parentLi = toggle.parentElement;

			if (!parentLi.dataset.expandSetup) {
				parentLi.dataset.expandSetup = 'true';

				parentLi.addEventListener('click', function(e) {
					const clickedLink = e.target.closest('a:not(.toggle)');
					if (clickedLink) {
						const href = clickedLink.getAttribute('href');
						if (href && href !== '#' && !href.endsWith('#')) {
							return;
						}
					}

					e.preventDefault();
					e.stopPropagation();
					parentLi.classList.toggle('expanded');
				});
			}
		});
	}
})();

(function autoHideMenu() {
	var menu = document.getElementById("menu-bar");

	var previousScrollTop = document.scrollingElement.scrollTop;

	document.addEventListener(
		"scroll",
		() => {
			if (
				menu.classList.contains("folded") &&
				document.scrollingElement.scrollTop < previousScrollTop
			) {
				menu.classList.remove("folded");
			} else if (
				!menu.classList.contains("folded") &&
				document.scrollingElement.scrollTop > previousScrollTop
			) {
				menu.classList.add("folded");
			}

			if (
				!menu.classList.contains("bordered") &&
				document.scrollingElement.scrollTop > 0
			) {
				menu.classList.add("bordered");
			}

			if (
				menu.classList.contains("bordered") &&
				document.scrollingElement.scrollTop === 0
			) {
				menu.classList.remove("bordered");
			}

			previousScrollTop = Math.max(
				document.scrollingElement.scrollTop,
				0
			);
		},
		{ passive: true }
	);
})();
