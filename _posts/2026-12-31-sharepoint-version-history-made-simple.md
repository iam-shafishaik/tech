---
layout: post
title: "SharePoint version history: restore a file without losing your work"
date: 2026-12-31 14:32:00 +0530
description: "Learn how to check earlier file versions, decide whether to restore one, and understand what happens next."
categories:
  - SharePoint Online
  - File management
toc:
  - id: basics
    title: What version history keeps
  - id: find-history
    title: Find a file's history
  - id: choose-action
    title: View or restore?
  - id: restore
    title: Restore with care
  - id: missing
    title: When history is missing
  - id: checklist
    title: Before you restore
---

<div class="article-opening reveal">
  <span class="opening-label">THE FIELD GUIDE</span>
  <p>Changed the wrong thing in a shared file? Version history can help you look back, compare, and recover an earlier copy. The key is to check first: restoring an old version changes the file people see now.</p>
  <div class="opening-stats">
    <div><b>OPEN</b><span>the history</span></div>
    <div><b>CHECK</b><span>the right copy</span></div>
    <div><b>RESTORE</b><span>only if needed</span></div>
  </div>
</div>

<section class="article-step reveal" id="basics">
  <div class="step-heading">
    <span class="step-number">01</span>
    <div><p class="step-kicker">A SAFER WAY TO LOOK BACK</p><h2>What version history keeps</h2></div>
  </div>
  <p>When versioning is enabled, SharePoint keeps earlier saved versions of a file in its history. Depending on the library settings, you can see when a version was recorded and who made the change, open an earlier copy, or restore it.</p>
  <div class="version-path" aria-label="The version history process">
    <div class="version-stage"><span>01</span><strong>File changes</strong><small>Someone updates a shared document.</small></div>
    <div class="version-stage"><span>02</span><strong>Version is saved</strong><small>SharePoint records a version based on its settings.</small></div>
    <div class="version-stage"><span>03</span><strong>You review it</strong><small>Open an earlier copy without changing today's file.</small></div>
    <div class="version-stage"><span>04</span><strong>Restore if needed</strong><small>The selected copy becomes current as a new version.</small></div>
  </div>
  <div class="permission-note"><span class="permission-lock">⌑</span><p><b>Useful to know:</b> Microsoft says version history is on by default for new Microsoft 365 lists and libraries. New libraries automatically save up to 500 versions, but an organization or site owner can set different limits. Older versions can eventually fall outside those limits.</p></div>
  <p>Version history is a way to recover from everyday edits—not a promise that every keystroke is saved forever. SharePoint may group saves into versions, and the number of versions kept depends on the library’s settings. See Microsoft’s guides to <a href="https://support.microsoft.com/en-us/sharepoint/lists/documents-and-library/how-versioning-works-in-lists-and-libraries">how versioning works</a> and <a href="https://learn.microsoft.com/en-us/sharepoint/document-library-version-history-limits">version history limits</a>.</p>
</section>

<section class="article-step reveal" id="find-history">
  <div class="step-heading">
    <span class="step-number">02</span>
    <div><p class="step-kicker">START WITH THE FILE</p><h2>Find a file's version history</h2></div>
  </div>
  <p>In the SharePoint document library, find the file you want to check. Then:</p>
  <div class="launch-sequence">
    <div><span>01</span><p>Open the menu next to the file—usually shown as <b>…</b> (More options).</p></div>
    <div><span>02</span><p>Select <b>Version history</b>. If it is not shown, check under <b>More</b>.</p></div>
    <div><span>03</span><p>Review the available versions and choose one to open or inspect.</p></div>
  </div>
  <p>The list can show dates and the people who changed the file. If you only need to check what an earlier copy contained, open it and leave the current version alone. For Office documents, Microsoft notes that you may be able to compare versions in the Office app.</p>
  <div class="tip-strip"><span>TAKE A MOMENT</span><p>Check the file name and the version date before opening or restoring anything—especially when several people are editing a shared document.</p></div>
</section>

<section class="article-step reveal" id="choose-action">
  <div class="step-heading">
    <span class="step-number">03</span>
    <div><p class="step-kicker">INSPECT FIRST, THEN DECIDE</p><h2>Do you need to view or restore?</h2></div>
  </div>
  <p>Viewing an old copy does not replace the current file. Restoring one does. Choose the action that matches what you need:</p>
  <div class="site-choice" data-site-choice>
    <div class="choice-header"><span class="choice-pulse"></span><span>WHAT ARE YOU TRYING TO DO?</span><span class="choice-hint">CHOOSE ONE</span></div>
    <div class="choice-tabs" role="tablist" aria-label="Choose what to do with a file version">
      <button class="choice-tab is-active" id="goal-view" type="button" role="tab" aria-selected="true" aria-controls="panel-view" tabindex="0" data-goal="view">Check an earlier copy</button>
      <button class="choice-tab" id="goal-restore" type="button" role="tab" aria-selected="false" aria-controls="panel-restore" tabindex="-1" data-goal="restore">Make it current again</button>
    </div>
    <div class="choice-panel" id="panel-view" role="tabpanel" aria-labelledby="goal-view" data-panel="view">
      <span class="choice-type">VIEW WITHOUT REPLACING</span>
      <h3>Look before you change anything.</h3>
      <p>Open the version and confirm it contains what you need. The current file stays as it is while you inspect the earlier copy.</p>
      <div class="choice-footer"><span>Read first</span><span>→</span><span>No restore</span></div>
    </div>
    <div class="choice-panel" id="panel-restore" role="tabpanel" aria-labelledby="goal-restore" data-panel="restore" hidden>
      <span class="choice-type">RESTORE AS THE NEW CURRENT VERSION</span>
      <h3>Bring back the earlier content.</h3>
      <p>Use Restore only after checking the version. SharePoint makes it the current file and adds it to the history as a new version.</p>
      <div class="choice-footer"><span>Confirm content</span><span>→</span><span>Restore</span></div>
    </div>
    <p class="choice-footnote">Restoring changes what people see in the shared file. Let collaborators know if the change affects their work.</p>
  </div>
</section>

<section class="article-step reveal" id="restore">
  <div class="step-heading">
    <span class="step-number">04</span>
    <div><p class="step-kicker">BRING BACK THE RIGHT COPY</p><h2>Restore an earlier version with care</h2></div>
  </div>
  <p>After opening <b>Version history</b>, use the menu for the version you want and select <b>Restore</b>. Read the confirmation carefully before you continue.</p>
  <div class="example-card">
    <span class="example-label">WHAT RESTORE DOES</span>
    <p>The older content becomes the current file, and SharePoint records that restored copy as a new version. The version that was current before the restore remains in the history, subject to your library’s version limits.</p>
  </div>
  <p>This means you can correct a mistake without deleting the more recent version from the history. Still, the restored content is now what people open, so check that it is the right document and tell anyone actively working in it.</p>
  <p>For the exact settings or to change how many versions are kept, ask a site owner. Microsoft’s <a href="https://support.microsoft.com/en-us/sharepoint/lists/documents-and-library/enable-and-configure-versioning-for-a-list-or-library">versioning settings guide</a> describes the options for lists and libraries.</p>
</section>

<section class="article-step reveal" id="missing">
  <div class="step-heading">
    <span class="step-number">05</span>
    <div><p class="step-kicker">A QUICK CHECK, NOT A GUESS</p><h2>When version history is missing</h2></div>
  </div>
  <p>If you cannot find the history or the version you need, check the likely causes before changing library settings:</p>
  <div class="launch-sequence">
    <div><span>01</span><p><b>Confirm the file.</b> Make sure you opened the menu for the correct file in the correct library.</p></div>
    <div><span>02</span><p><b>Look under More.</b> The menu can place <b>Version history</b> under another menu item.</p></div>
    <div><span>03</span><p><b>Ask about access.</b> Your permissions may not let you view version history or library settings.</p></div>
    <div><span>04</span><p><b>Ask the site owner.</b> Versioning may be off for an older library, or the version may be outside its retention limits.</p></div>
  </div>
  <div class="permission-note"><span class="permission-lock">⌑</span><p><b>Keep the fix small:</b> ask the library owner to check that library’s version settings. Do not change site-wide settings just to recover one file.</p></div>
</section>

<section class="article-step reveal" id="checklist">
  <div class="step-heading">
    <span class="step-number">06</span>
    <div><p class="step-kicker">BEFORE YOU SELECT RESTORE</p><h2>Use this quick check</h2></div>
  </div>
  <p>Take a moment to confirm the version and the impact before making it current:</p>
  <div class="launch-checklist" data-launch-checklist data-check-incomplete="A quick review can prevent a second mistake." data-check-complete="You checked the version and considered its impact.">
    <div class="checklist-top">
      <div><span class="checklist-label">VERSION CHECK</span><h3>Restore with confidence.</h3></div>
      <div class="checklist-progress"><span data-check-count>0 OF 5 COMPLETE</span><div class="check-progress-track"><i data-check-progress></i></div></div>
    </div>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">I opened the history for the correct file.</span><span class="check-number">01</span></label>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">I checked the date and content of the version.</span><span class="check-number">02</span></label>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">I know that restoring changes the current file.</span><span class="check-number">03</span></label>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">I have told collaborators if their work may be affected.</span><span class="check-number">04</span></label>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">I know who to ask if the version I need is not available.</span><span class="check-number">05</span></label>
    <p class="checklist-finish" data-check-finish aria-live="polite">A quick review can prevent a second mistake.</p>
  </div>
</section>

<div class="article-takeaway reveal">
  <span class="takeaway-mark" aria-hidden="true">✳</span>
  <div><span class="takeaway-label">REMEMBER</span><p>Open the history, check the copy, and restore only when you want that earlier content to become the shared file again.</p></div>
</div>

<section class="article-references reveal" aria-labelledby="references-heading">
  <p class="step-kicker">GO DEEPER</p>
  <h2 id="references-heading">Official references</h2>
  <a href="https://support.microsoft.com/en-us/sharepoint/lists/documents-and-library/how-versioning-works-in-lists-and-libraries"><span>01</span><b>How versioning works in lists and libraries</b><i aria-hidden="true">↗</i></a>
  <a href="https://support.microsoft.com/en-us/sharepoint/lists/documents-and-library/enable-and-configure-versioning-for-a-list-or-library"><span>02</span><b>Enable and configure versioning</b><i aria-hidden="true">↗</i></a>
  <a href="https://learn.microsoft.com/en-us/sharepoint/document-library-version-history-limits"><span>03</span><b>Version history limits for SharePoint libraries</b><i aria-hidden="true">↗</i></a>
  <p class="reference-note">Labels and version limits can vary by library, site, and organization. Ask a site owner or administrator if the options differ from this guide.</p>
</section>
