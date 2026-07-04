# Bookmark to RSS-Librarian Browser Extension

This extension "integrates" with [RSS-Librarian](https://www.rsslibrarian.ch/librarian.php). It allows you to automatically send sites that you bookmark in your browser to an RSS-Lib instance as a secondary backup.

## How to Use

- Install the [extension](https://addons.mozilla.org/en-US/firefox/addon/bookmark-to-rss-librarian/)
- Follow set up steps from [RSS-Librarian](https://github.com/thefranke/rss-librarian/wiki#how-to-use)
- Go to the extension settings page and add the random id that was generated to the first field
- If you're using a self-hosted instance of RSS-Librarian, you can edit the second field to point to your own instance. This field defaults to `thefranke`'s own public instance which is usable for anyone
- You're all set! Anytime you bookmark a page it will _also_ be sent to RSS-Librarian for consuming through an RSS reader later

### What is RSS Librarian?

It's a service that receives a url, parses the page, and saves it to an RSS feed to read later. This way if you find something cool while browsing but don't want to read it now, you can bookmark it and read it later in your RSS reader of choice.

### Why this vs a bookmarklet?

`thefranke` made sure that there was an easy way to get started with RSS-Librarian, and he makes sure to generate a bookmarklet that people can use once they've created a "user". Here's a couple reasons why I went this way instead of using that:

- I couldn't figure out how to use bookmarklets on Firefox for Android
- My workaround to using bookmarklets was to create a Tasker action that I could share a URL to instead.
- The Tasker action works, but will eventually be killed by my phones _aggressive_ background app manager; even with all the options set to leave it alone.
- The above annoys me when I find something cool, try to send it and realize I have to restart the Tasker action.
- I can install this on Firefox for Android so I have the same ability to save article to an RSS feed with minimal up front effort
- It won't be killed by the OS app manager :)
- Now I don't have to run Tasker, saving some battery in the process hopefully.
- I get redundancy for the things I bookmark. They exist in both my Firefox Sync account as well as my RSS feed.

----

Thank you to [`thefranke`](https://github.com/thefranke) for creating RSS-Librarian. It's a great tool that I use every day!
