# NotGovUK sitemap catalogue

Offline snapshot of 57 sitemap pages (2026-11-27). Use this for purpose and when/when-not-to-use guidance; use [classes.md](classes.md) for React exports, Sass classes and modifiers and [source-guide.md](source-guide.md) for integration details. Links below are provenance only, not required for routine component selection. This is not an exhaustive interaction specification; destructive/submitting/external controls were not exhaustively exercised.

## [About NotGovUK](https://not-gov.uk/)
- NotGovUK is an implementation of the GOV.UK Design System in React that provides support for writing internal applications in addition to public ones. (See also: Design decisions)

## [Components](https://not-gov.uk/components)
- Components are reusable parts of the user interface that have been made to support a variety of applications.

## [Aside](https://not-gov.uk/components/aside) — Unofficial
- Purpose: A component for displaying indirectly related content.
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Back link](https://not-gov.uk/components/back-link)
- Purpose: Use the back link component to help users go back to the previous page in a multi-page transaction. Back
- Use: Always include the back link component on GOV.UK question pages.
- Avoid: Never use the back link component together with breadcrumbs. If necessary, you should do research with your users to learn which they find more helpful in your service.

## [Breadcrumbs](https://not-gov.uk/components/breadcrumbs)
- Purpose: The breadcrumbs component helps users to understand where they are within a website’s structure and move between levels.
- Use: Use the breadcrumbs component when you need to help users understand and move between the multiple levels of a website.
- Avoid: Do not use the breadcrumbs component on websites with a flat structure, or to show progress through a linear journey or transaction.

## [Button](https://not-gov.uk/components/button)
- See [offline class map](classes.md) for implementation.
- Use: Use the button component to help users carry out an action like starting an application or saving their information.
- Avoid: no explicit exclusion on this page; evaluate context.

## [Button group](https://not-gov.uk/components/button-group) — Internal
- Purpose: A component for grouping buttons and links on a single line. OneTwoThree
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Checkboxes](https://not-gov.uk/components/checkboxes)
- Purpose: Let users select one or more options by using the checkboxes component.
- Use: When users can select one or more options.
- Avoid: When users can only choose one option; use radios.

## [Cookie banner](https://not-gov.uk/components/cookie-banner) — Experimental
- Purpose: Allow users to accept or reject non-essential cookies (experimental).
- Use: Use this component if your service sets any cookies on a user’s device.
- Avoid: no explicit exclusion on this page; evaluate context.

## [Date input](https://not-gov.uk/components/date-input)
- Purpose: Use the date input component to help users enter a memorable date or one they can easily look up.
- Use: Use the date input component when you’re asking users for a date they’ll already know, or can look up without using a calendar.
- Avoid: Do not use the date input component if users are unlikely to know the exact date of the event you’re asking about.

## [Details](https://not-gov.uk/components/details)
- Purpose: Make a page easier to scan by letting users reveal more detailed information only if they need it.
- Use: Use the details component to make a page easier to scan when it contains information that only some users will need.
- Avoid: Do not use the details component to hide information that the majority of your users will need.

## [Error message](https://not-gov.uk/components/error-message)
- Purpose: Follow the validation pattern and show an error message when there is a validation error. In the error message explain what went wrong and how to fix it.
- Use: Show an error message next to the field and in the error summary when there is a validation error.
- Avoid: Do not use error messages to tell a user that they are not eligible or do not have permission to do something. Or to tell them about a lack of capacity or other problem the user cannot fix - because the problem is with the service rather than with the information the user has provided.

## [Error summary](https://not-gov.uk/components/error-summary)
- Purpose: Use this component at the top of a page to summarise any errors a user has made.
- Use: Always show an error summary when there is a validation error, even if there’s only one.
- Avoid: no explicit exclusion on this page; evaluate context.

## [FieldSet](https://not-gov.uk/components/fieldset)
- Purpose: Use the fieldset component to group related form inputs. My fieldsetContent
- Use: Use the fieldset component when you need to show a relationship between multiple form inputs. For example, you may need to group a set of text inputs into a single fieldset when asking for an address.
- Avoid: no explicit exclusion on this page; evaluate context.

## [File upload](https://not-gov.uk/components/file-upload)
- Purpose: Help users select and upload a file. Upload a file
- Use: You should only ask users to upload something if it’s critical to the delivery of your service.
- Avoid: no explicit exclusion on this page; evaluate context.

## [Footer](https://not-gov.uk/components/footer)
- Purpose: The footer provides copyright, licensing and other information about your service and department. All content is available under the Open Government Licence v3.0, except where otherwise stated© Crown copyright
- Use: Use the footer at the bottom of every page of your service.
- Avoid: no explicit exclusion on this page; evaluate context.

## [Form](https://not-gov.uk/components/form) — Unofficial / Experimental
- Purpose: Collect user input with an unofficial, experimental form wrapper.
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Form field](https://not-gov.uk/components/form-field) — Unofficial
- Purpose: A component for colecting a piece of data from the user. The type of form field that is rendered will depend on the props that are supplied to it. For example, providing a few options will cause it to render as some radio buttons.
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Form group](https://not-gov.uk/components/form-group) — Internal
- Purpose: A group of form fields. BirthdayEnter your date of birth
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Generic header](https://not-gov.uk/components/generic-header)
- Purpose: Use this generic version of the header to tell users they’re using a government service that’s not part of the GOV.UK website.
- Use: Use for a public government service outside GOV.UK; its department-colour options also support internal apps. Do not put navigation links in the header; use service navigation separately.
- Avoid: On `gov.uk/[service]`, `[service].service.gov.uk` or `[blog].blog.gov.uk`, use the GOV.UK header instead.

## [GOV.UK header](https://not-gov.uk/components/header)
- Purpose: The GOV.UK header component tells users they’re using a service on GOV.UK and lets them use GOV.UK-wide tools. Also known as the GOV.UK masthead.
- Use: Only on `gov.uk/[service]`, `[service].service.gov.uk` or `[blog].blog.gov.uk`.
- Avoid: Off these domains; use GenericHeader instead. Put service name/navigation in ServiceNavigation, not this header.

## [Hint](https://not-gov.uk/components/hint) — Internal
- Purpose: Hint text for a form field. Hint text
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Input](https://not-gov.uk/components/input) — Internal
- Purpose: A component to allow users to enter a small, single piece of data.
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Inset text](https://not-gov.uk/components/inset-text)
- Purpose: A block of text that is inset.
- Use: Use the inset text component to differentiate a block of text from the content that surrounds it, for example:
- Avoid: Some users do not notice inset text if it’s used on complex pages or near to other visually prominent elements. For this reason, avoid using inset text as a way of highlighting very important information that users need to see.

## [Label](https://not-gov.uk/components/label) — Internal
- Purpose: A label for a form field. My label
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Link](https://not-gov.uk/components/link) — Pseudo-component
- Purpose: A drop in replacement for the standard HTML <a> tag, with GovUK styling, that supports fast, client-side navigation.
- Use: Use this component wherever you would normally use a normal HTML <a> tag.
- Avoid: no explicit exclusion on this page; evaluate context.

## [Navigation menu](https://not-gov.uk/components/navigation-menu) — Unofficial
- Purpose: A component that provides users with a list of pages to choose from.
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Notification banner Experimental](https://not-gov.uk/components/notification-banner)
- Purpose: Allow users to accept or reject non-essential cookies (experimental).
- Use: A notification banner lets you tell the user about something that’s not directly relevant to the thing they’re trying to do on that page of the service. For example:
- Avoid: Use notification banners sparingly. There’s evidence that people often miss them, and using them too often is likely to make this problem worse.

## [Page](https://not-gov.uk/components/page) — Unofficial
- Purpose: A fully branded page with content sandwiched between the header and footer. Skip to main contentMy service
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Pagination](https://not-gov.uk/components/pagination)
- Purpose: Help users navigate forwards and backwards through a series of pages. For example, search results or guidance that’s divided into multiple website pages — like the GOV.UK mainstream guide format.
- Use: Consider using pagination when:
- Avoid: Only break up content onto separate pages if it improves the performance or usability of your service.

## [Panel](https://not-gov.uk/components/panel)
- Purpose: The panel component is a visible container used on confirmation or results pages to highlight important content.
- Use: Use the panel component to display important information when a transaction has been completed.
- Avoid: Never use the panel component to highlight important information within body content.

## [Phase banner](https://not-gov.uk/components/phase-banner)
- Purpose: Use the phase banner component to show users your service is still being worked on.
- Use: You must use the phase banner component if your service is still being developed and is hosted on the service.gov.uk subdomain. Use an alpha banner when your service is in alpha, and a beta banner if your service is in private or public beta.
- Avoid: no explicit exclusion on this page; evaluate context.

## [Radios](https://not-gov.uk/components/radios)
- See [offline class map](classes.md) for implementation.
- Use: Use the radios component when users can only select one option from a list.
- Avoid: Do not use the radios component if users might need to select more than one option. In this case, you should use the checkboxes component instead.

## [Search box](https://not-gov.uk/components/search-box) — Unofficial / Experimental
- Purpose: Collect user input with an unofficial, experimental form wrapper.
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Select](https://not-gov.uk/components/select)
- See [offline class map](classes.md) for implementation.
- Use: The select component should only be used as a last resort in public-facing services because research shows that some users find selects very difficult to use.
- Avoid: no explicit exclusion on this page; evaluate context.

## [Service navigation](https://not-gov.uk/components/service-navigation)
- Purpose: Service navigation helps users understand that they’re using your service and lets them navigate around your service.
- Use: Use the Service navigation to help users understand that they’re using your service.
- Avoid: no explicit exclusion on this page; evaluate context.

## [Skip link](https://not-gov.uk/components/skip-link)
- Purpose: Use the skip link component to help keyboard-only users skip to the main content on a page.
- Use: All GOV.UK pages must include a skip link in the header.
- Avoid: no explicit exclusion on this page; evaluate context.

## [Standalone input](https://not-gov.uk/components/standalone-input) — Unofficial / Experimental
- Purpose: Collect user input with an unofficial, experimental form wrapper.
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Summary card](https://not-gov.uk/components/summary-card) — Internal
- Purpose: A component to split multiple summary lists.
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Summary list](https://not-gov.uk/components/summary-list)
- Purpose: Use a summary list to summarise information, for example, a user’s responses at the end of a form. NameSarah PhilipsChange nameDate of birth5 January 1978Change date of birthAddress72 Guild StreetLondonSE23 6FHChange addressContact details
- Use: Use a summary list to show information as a list of key facts.
- Avoid: The summary list uses the description list (<dl>) HTML element, so only use it to present information that has a key and at least one value.

## [Table](https://not-gov.uk/components/table)
- Purpose: Use the table component to make information easier to compare and scan for users. Dates and amountsDateAmountFirst 6 weeks£109.80 per weekNext 33 weeks£109.80 per weekTotal estimated pay£4,282.20
- Use: Use the table component to let users compare information in rows and columns.
- Avoid: Never use the table component to layout content on a page. Instead, use the grid system.

## [Tabs](https://not-gov.uk/components/tabs)
- Purpose: The tabs component lets users navigate between related sections of content, displaying one section at a time.
- Use: For short related sections where switching in place helps users compare content.
- Avoid: Slow-to-load large sections or page navigation.

## [Tag](https://not-gov.uk/components/tag)
- Purpose: A component to display the status of something. Completed
- Use: Use the tag component when it’s possible for something to have more than one status and it’s useful for the user to know about that status. For example, you can use a tag to show whether an item in a [task list] has been ‘completed’.
- Avoid: no explicit exclusion on this page; evaluate context.

## [Task list](https://not-gov.uk/components/task-list)
- Purpose: The task list component displays all the tasks a user needs to do, and allows users to easily identify which ones are done and which they still need to do.
- Use: Use the task list to give users more control over how they complete long, complex services.
- Avoid: Try to simplify the service before you use a task list. If you’re able to reduce the number of tasks or steps involved, you might not need one.

## [Text input](https://not-gov.uk/components/text-input)
- See [offline class map](classes.md) for implementation.
- Use: Use the text input component when you need to let users enter text that’s no longer than a single line, such as their name or phone number.
- Avoid: Do not use the text input component if you need to let users enter longer answers that might span multiple lines. In this case, you should use the textarea component.

## [Textarea](https://not-gov.uk/components/textarea)
- See [offline class map](classes.md) for implementation.
- Use: Use the textarea component when you need to let users enter an amount of text that’s longer than a single line.
- Avoid: Users can find open-ended questions difficult to answer. It might be better to break up one complex question into a series of simple ones, for example where users can select from options using radios.

## [Visually hidden](https://not-gov.uk/components/visually-hidden) — Internal
- Purpose: Invisible text that can be read by software such as screen-readers. Error: Something went wrong
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Warning text](https://not-gov.uk/components/warning-text)
- Purpose: A component to warn the user of something important. !Warning
- Use: Use the warning text component when you need to warn users about something important, such as legal consequences of an action, or lack of action, that they might take.
- Avoid: no explicit exclusion on this page; evaluate context.

## [Width container](https://not-gov.uk/components/width-container) — Pseudo-component
- Purpose: A simple container to limit the width of its contents.
- Use: no explicit use guidance in the snapshot; evaluate the journey and [class map](classes.md).
- Avoid: no explicit exclusion on this page; evaluate context.

## [Working on and contributing to NotGovUK](https://not-gov.uk/contributing)
- Pull requests are welcome but it is probably best to open an issue first to discuss what you think needs to change.

## [Design decisions](https://not-gov.uk/design-decisions)
- Here, I will try to document the design decisions I have made in NotGovUK so that you can evaluate both whether NotGovUK is suitable for your project as well as the sanity of its author.

## [Getting Started](https://not-gov.uk/get-started)
- In order to consume these components you will require a system that utilises a bundler (such as Webpack) that can process imported assets such as images, fonts and Sass files. Create React App may be able to do this but does not provide Server-Side Rendering (SSR). You will also need to ensure that you provide an instance of a router, such as react-router.

## [Sitemap](https://not-gov.uk/sitemap)
- Index of the site’s documentation pages.

## [Styles](https://not-gov.uk/styles)
- Make your service look and feel like GOV.UK.

## [Forms](https://not-gov.uk/styles/forms)
- This page demonstrates the styling on base (and other common), form-related elements. It is not intended for direct re-use. Instead, please see the components.

## [Font](https://not-gov.uk/styles/typography)
- If your service is on the service.gov.uk subdomain you must use the GDS Transport font.

## [Working on your project](https://not-gov.uk/working-on-your-project)
- (Ensure you have first set up your project.)
