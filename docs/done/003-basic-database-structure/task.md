# Basic db structure

Goal: determine what collections (with fields and relations) are required for the app.

sonda.space is an app that let's musicians share recodings. The main usecase for now is to upload recordings from rehearshals or studio and organize them in time. It should allow to review different versions, add comments, etc.

The central organization is a space. A space is a collection of songs, recodings, users and permissions. One user can belong to several spaces and have different access levels to each space. The access levels (for now) are manage, edit, view. The difference between manage and view is that maangers can add and remove users and change its access level.

The recordings are the other main entity. Usually is just an audio file (but in the future will allow multitrack recordings). Each recording can belong to a song (but is not required: we will show all recordings not attached to songs). Optional, a song can belong to an album.

Users can comment recodings (the whole recording, a point in time or a region in time), songs and albums. The dashboard of the space will show all activity of the space (entities created or updated and comments) sorted by time, so users can see what's new since last login.

One of the usecases is to have several recordings for the same song (for example, several rehearshals) to compare, comment, etc.

All audio files could have some additional metadata files. Initially each audio file will have peaks-30pps data (json array of numbers 30 points per second) that will be used to create audio waveforms

Potential features (not implemented yet) will be tags or polls (for voting: for example, choose a reference from several recordings)
