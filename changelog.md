# MA Browser Card

## V 3.14.0

This is a big one with lots of new features and bug fixes. Thanks to people have been helping test the fixes.

*New features*

Queue
- The queue can now be viewed from a tab on the sidebar
- Save queue as playlist
- Drag to reorder

- New long press/right click menu options for go to artist or album
- Artist and album pages now have more detail
- Start an endless artist mix from the artist page

- Volume % now shows when adjusting the slider


*Fixed*
- Fixed an issue where favourite radio stations weren't showing correctly. Please enter your user name in the new config option OR toggle the radio favourites option to display all in the library.
- Fixed an issue where artists, albums and tracks weren't all being pulled correctly from some streaming services
- Fixed an issue where the now playing queue was highlighting the wrong track

* Please note the new config options *
- radio_favourites_only (default true): set false to show every library radio station on the home page and Radio tab
- ma_username: for setups where Music Assistant favourites are per user and the integration's default user doesn't have them


## V 3.14.0b
New Features
- Artist view now has more meta data  information & you can start and endless mix
- Context menu now includes "Go to album" & "Go to Artist" if relevant
- Album view has more meta data information
- Queue can now be accessed from the side bar as well as by clicking on the player
- Queue can now be reorganized by clicking and dragging items up and down. Dragging an already played item down will create a copy of it in the queue to be played
- You can "Save Queue as a Playlist"

## V 3.13.1
Fixed an issue where artists, albums and tracks weren't all being pulled correctly from some streaming services
Fixed an issue where the now playing queue was highlighting the wrong track

## V 3.13.0
** Please Note Name Change**
From this release the card will appear in the dashboard list and Marketplace as "Music Assistant Media Hub" to better reflect what the card now does. The code of the card will still display ma-browser-card in places and this is to help prevent breaking changes.

Added

Now displays item as busy when when sending a request to Music Assistant and other clicks will not be registered until the initial request has been completed or timed out.
You can now choose what order your favourited items are displayed. Alphabetical, last played or by play count.


## V 3.12.0
- When scrolling through a section then drilling down, clicking back will now return you to where you got to rather than the top of the list again
- When searching and the browsing an album/artist/playlist and then click back you are now returned to your search rather than home
- Font size is now customisable
- UI is more standardised using rounded rectangles throughout rather than a mixture of pills and recatngles
- Album sort order within artists is now customisable
- Players can now be selected in the UI config
- Order players are shown can be customised
  
Fixed
- Play all/Shuffle all didn't clear the playlist properly 

## V 3.12.0b
- When scrolling through a section then drilling down, clicking back will now return you to where you got to rather than the top of the list again
- Font size is now customisable
- UI is more standardised using rounded rectangles throughout rather than a mixture of pills and recatngles

Fixed
- Play all/Shuffle all didn't clear the playlist properly 

## V 3.11.4
When searching and the browsing an album/artist/playlist and then click back you are now returned to your search rather than home

## V 3.11.3
Fixed an issue where wrong players were selected after a restart and not refreshed properly

## V 3.11.2
Changed loading to lazy loading for better performance and removing caps

## V3.11.1
Fixed a bug with the way player groups were treated

## V 3.11.0
Auto select a playing player.
Show all playing players.
Set default player.
Smart select player based on area.

Updated Podcast and Audiobook icons.

## V 3.10.1
Items in the player queue can now be selected to jump forwards or backwards.

## V 3.10.0
New feature - Added the ability to add and remove favourites

## V 3.9.2
New Feature - Added optional ingress when using Music Assistant add-on for better connection from outside home network - Contributed by FabLabRacing


## V 3.9.1
Fixed - Not all sections were accounted for when assigning custom colours

## V 3.9.0
New Features
- Fully customisable colours (6 different areas to customise)
- Customise dashboard display order
- Customise search results order

New Categories (May require further testing, please report any issues with these via the github page)
- Audiobooks, continue where you left off
- Podcasts, continue episode/next episode. This will display your next unplayed episode so you may have to mark previous episodes as played.

## V 3.8.2
Fixed artist artwork looking too small next to album artwork
Fixed configuration UI now directs users to new way to gain entity ID

## V 3.8.1
Added Playlists to recently played section

## V 3.8.0
- Added "Browse Tracks" option to long press menu on albums & Playlists
- Added "Browse Albums" option to long press menu on Artists
- Added the "Browse" option to list of options for default single click in config options
- Expanded scope of "Recently Played" items to include artists

## V 3.7.2
Fixed an issue with the press and hold menu for touchscreen devices not showing correctly.

## V 3.7.1
Queue Management Improvements
- New clear queue button
- Changed the right click options to add to queue, insert next or clear queue and play

## V 3.6.1
Added placeholder artwork when art isnt found for a tile. Using an SVG of the Music Assistant logo.

## V 3.6.0
Adds optional favourites section to the main dashboard. Contribution by DrHack1

## V 3.5.2
Fixed a bug in the artwork fetch

## V 3.5.1
Increased the maximum limit for the UI slider controlling card height to 2500px

## V 3.5.0
New Feature
You can now resize artwork tiles.

Bug Fix
Updated the way artwork is fetched to compensate for the deprecation of the old method by MA

## V 3.4.0b
Added compatibility with HA 2026.6 new card suggestion feature

## V 3.3.0
Added the ability to configure the card using the Home Assistant UI.

Removed a duplicate waitWS command.
Fixed a bug where event listener wasn't removed correctly.

## V 3.2.0
A redesign of the Retro theme

## V 3.1.0
#### **New Features**
- New "retro" theme
- Can now adjust the number of items shown in each section on the home screen

### **Bug Fixes**
- Fixed an issue where sections would sometimes disappear when updating the dashboard theme or card
- Volume symbol now fits the themes better

## V 3.0.1
- HACs store compatibility update

## V 3.0.0
#### **New Features**
- Adjustable side bar size
- Ability to move player to top or bottom
- Ability to move the sidebar to the top, then move player to top or bottom
- Can now customise the header bar icon, main title and subtitle or hide it completely
- Set default action to enqueue now as well as play

### **Bug Fixes**
- Fixed an issue where recently added media would not be fetched correctly. MA token now required to display this correctly

## V 2.1.0

#### **New Features**
**Themes**
- Select light or dark card themes
- Select auto (default) to copy your dashboard Theme

#### **Visual Improvements**
- Changed Radio & Search icons to fit with the visuals of the rest of the card
- Stopped the playback controls rendering as emoji on certain devices

## V 2.0.0
Initial public release
