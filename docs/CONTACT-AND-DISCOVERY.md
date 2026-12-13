# Contact, scheduling and discovery

Updated 13 December 2026 after the owner's follow-up. This supersedes the original pinned-only discovery and basic contact-fallback design.

## Discovery behavior

Home and /links use the same real published content. The default choice rotates once per Eastern calendar day. The daily choice is deterministic, so reloads and the two views agree. It does not change while a person is reading the page.

“Show another” makes a random selection from the other published items and avoids repeats until the small collection is exhausted. It is a real button, keeps focus, announces the new title and updates Latest so the selected story is not duplicated. It has no tracking ID, cookies or storage. Photos in inactive templates do not load until that item is shown.

To deliberately hold a discovery during a social campaign, set `discoveryPinned: true` in that published item's frontmatter. Do not pin several at once. Existing `featured` metadata remains available for editorial use, but does not prevent rotation by itself. The actual article URLs remain unchanged.

Pages remain static and progressively enhanced: the build renders one real discovery, then JavaScript chooses the current day's item. Without JavaScript, the built selection and its native link still work; refreshing the daily selection without JavaScript requires another build. There is no fake content and no automatic carousel.

## Contact experience

/contact/ is the only page that displays the owner's contact email. Main navigation is Resources → Writing → Contact me on desktop and mobile; footer and other contact/correction/privacy entry points also lead here. /collaborate/ keeps its real 308 redirect.

The public page offers two working paths:

- A plain email address with Copy email. If clipboard permission fails, the address is selected for manual copying. The address stays readable without JavaScript.
- The saved Cal.com booking link. “No suitable time? Email me” returns to the email section.

The owner chose this simpler approach after email-app and webmail links were unreliable in the preview. There are no native email-app links, Gmail/Outlook compose links or email items in social/share lists. No operating-system calibration, paid service, provider account or API key is needed. The website cannot send a message on the visitor's behalf; the visitor copies the address and uses their own email service.

The old email-draft form and its launch helpers are removed. An optional genuine server-delivery form is shown only when its existing Resend/Upstash architecture is fully configured and enabled. That integration remains disabled and is not necessary for the current contact flow. No draft-form placeholder is published. Optional integration activation must satisfy the owner's free-only rule.

## Owner-approved call policy

The owner explicitly chose:

| Setting | Value |
| --- | --- |
| Calendar | Outlook / Microsoft |
| Contact/account notification email | owolabi.omoshola@outlook.com |
| Provider/plan | Cal.com Individuals (free) |
| Session | 20-minute introductory conversation |
| Days | Tuesdays and Thursdays |
| Availability window | 6:00–8:00 pm |
| Time zone | America/New_York (Eastern; observes daylight saving) |
| Confirmation | Owner approval required; a selected time is a request until accepted |

The code source for this policy is `BOOKING_PREFERENCES` in src/utils/booking.ts. Public copy says that requests require review, never that choosing a slot guarantees a confirmed appointment. Following the owner’s copy feedback, the contact page omits provider/subscription explanations and the duration/weekly availability summary. Those details stay in the actual scheduling screen and internal operations. Obvious instructions and repeated reassurance were also trimmed; the email-draft distinction remains because it affects whether a message is actually sent.

## Actual account configuration

The owner signed up and connected the apps. The signed-in Cal.com UI was inspected on 13 December 2026. These changes were saved and their resulting state was checked:

- Account/public profile: `omoshola-owolabi-ccqro7`; notification/account email `owolabi.omoshola@outlook.com`.
- Outlook Calendar is connected. The main Calendar receives accepted events and is checked for conflicts. Holiday and birthday calendars were left off.
- The default availability schedule is now **Introductory calls**, with only Tuesday and Thursday 18:00–20:00, America/New_York.
- The existing 30-minute event was changed to **Introductory conversation**, 20 minutes, slug `intro`, with Zoom Video as the location. Zoom and FaceTime were already connected by the owner; FaceTime remains connected but is not offered as a location for this event. Zoom provides one clear cross-platform default.
- **Requires confirmation: on; Always selected.** The restriction to free email providers is off, so every request needs approval. **Unconfirmed bookings still block calendar slots: checked.**
- The booking form requires name, email and **What would you like to discuss?** with a short context prompt. Phone is hidden. No newsletter enrollment or payment was added.
- The unused 15-minute default link and Secret meeting are off/hidden. No event was deleted and no Discover marketplace listing was published.

The saved public event is [Introductory conversation](https://cal.com/omoshola-owolabi-ccqro7/intro). Its live page visibly showed “Requires confirmation”, 20 minutes, Zoom Video, Eastern time and Tuesday/Thursday dates. Tuesday 15 December showed slots 18:00, 18:20, 18:40, 19:00, 19:20 and 19:40; other weekdays and weekends were unavailable. Selecting 18:00 opened the real context form for 18:00–18:20. A labelled owner-only request was subsequently submitted; see the live test log below.

The verified public URL is the default in `src/utils/booking.ts`, so it works in an ordinary build without secrets. These optional build variables override it:

```dotenv
BOOKING_ENABLED=true
BOOKING_URL=https://cal.com/omoshola-owolabi-ccqro7/intro
```

Set `BOOKING_ENABLED=false` and rebuild to hide scheduling and retain the email alternative. An invalid or empty explicit URL fails closed. These are public settings, not API credentials. The website uses a normal link, with no tracking script, iframe, calendar token or scheduling dependency. Cal.com loads only after a visitor follows the link.

## Live booking test and remaining checks

On 13 December 2026 a single clearly labelled **website booking test** was submitted through a guest browser using only the owner's Outlook email, for Tuesday 15 December 18:00–18:20 Eastern. No uninvolved guest was contacted. No marketing email was sent.

| Check | Observed result |
| --- | --- |
| Guest submission | “Your booking has been submitted”; owner still needs to confirm or reject |
| Host dashboard | Unconfirmed, with Confirm and Reject actions |
| Pending availability protection | 18:00 disappeared from the public picker; 18:20 onward remained available |
| Outlook delivery | Actual “Awaiting approval” host message and “Booking request submitted” guest message arrived in the owner's inbox |
| Subsequent confirmation | The test later showed confirmed, an invitation arrived and Cal.com generated a Zoom meeting URL |
| Approval | **Verified with the owner:** the owner explicitly confirmed “Yes — I approved the test request.” The agent did not click Confirm. The observed pending → owner approval → confirmation/invitation flow therefore passed. |
| Cancellation/cleanup | Guest cancellation succeeded with an explicit test-cleanup reason; cancellation mail and meeting cancellation arrived in Outlook; 18:00 returned to public availability |
| Calendar and Zoom limits | Invitation delivery and a generated Zoom URL were observed; the actual Outlook calendar entry and joining the Zoom room were not separately inspected |
| Rescheduling | Not exercised |

The test appointment is cancelled; no test call remains scheduled. Test messages/history remain in the owner's services through normal retention; they were not permanently deleted. No approval tokens, private booking-management URLs or Zoom credentials are copied into the repository/report.

Before production release:

1. Use an owner-controlled guest identity distinct from the host email to inspect the actual Outlook calendar entry, open the generated Zoom room and exercise rescheduling. Pending → explicit owner approval → invitation and cancellation already passed using the owner’s Outlook address in both roles.
2. Verify an actual busy Outlook interval inside the approved window is excluded. Conflict checking is enabled; a live busy-calendar test was not performed. Pending slot blocking and release after cancellation are already verified.
3. Check guest-local time against the Eastern window including daylight-saving boundaries; review the contact page on a physical phone/Instagram browser.

Provider defaults for buffers/notice were not changed. Optional 24-hour notice or a buffer can be considered later; neither is claimed as active. No production website deployment is authorized by this work. Cal.com account settings are live, while the website changes remain local.

## Tests and evidence

Unit tests cover Eastern day boundaries, stable ordering, full discovery rotation, explicit pinning, nonrepeating manual discovery, verified/unsafe booking configuration, content schemas and the isolated server integrations. The focused browser check covers live discovery changes, Latest deduplication, focus/status announcements, home/links agreement, the real booking URL, readable plain email, copy success, manual selection after clipboard denial, the alternative-time anchor and no-JavaScript access. No email-app launch is attempted or claimed.

Build/content/HTTP/layout/accessibility checks continue to apply. Current test results and screenshots are in IMPLEMENTATION-REPORT.md. Provider setup/delivery tests are separately recorded above; local mocked tests are not treated as live provider success.

Provider facts checked against [Cal.com pricing](https://cal.com/pricing), [Outlook integration](https://cal.com/apps/office365-calendar), [confirmation policy](https://cal.com/features/requires-confirmation), and [buffers/limits](https://cal.com/features/buffers-and-limits). The owner supplied the signed-in free account; no paid upgrade, trial or fee was accepted.
