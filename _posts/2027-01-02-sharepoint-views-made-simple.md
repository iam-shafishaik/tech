---
layout: post
title: "SharePoint views made simple: sort, filter, and save a useful view"
date: 2027-01-02 12:45:00 +0530
description: "Learn how to sort and filter a SharePoint list or library, then save a view you can use again."
categories:
  - SharePoint Online
  - Lists and libraries
toc:
  - id: view-basics
    title: What a view changes
  - id: quick-view
    title: Sort or filter for now
  - id: save-view
    title: Save a view to reuse
  - id: choose-view
    title: Pick a personal or shared view
  - id: troubleshoot
    title: When a view looks different
  - id: checklist
    title: Check before saving
---

<div class="article-opening reveal">
  <span class="opening-label">THE FIELD GUIDE</span>
  <p>A busy SharePoint list or library can feel like a crowded desk. A <b>view</b> helps you focus on the columns and items you need—without making another copy of the list or files.</p>
  <div class="opening-stats">
    <div><b>SHOW</b><span>what matters</span></div>
    <div><b>SORT</b><span>into order</span></div>
    <div><b>SAVE</b><span>for next time</span></div>
  </div>
</div>

<section class="article-step reveal" id="view-basics">
  <div class="step-heading">
    <span class="step-number">01</span>
    <div><p class="step-kicker">A DIFFERENT WAY TO LOOK</p><h2>What a view changes</h2></div>
  </div>
  <p>A view is a way to display items in a list or files in a library. It can show selected columns, sort items, filter what appears, or group similar items. The underlying items stay where they are.</p>
  <div class="content-map">
    <div class="map-card map-page"><span class="map-icon">↕</span><span class="map-label">SORT</span><h3>Put in order</h3><p>For example, show due dates from soonest to latest.</p><span class="map-line"></span></div>
    <div class="map-card map-library"><span class="map-icon">⌕</span><span class="map-label">FILTER</span><h3>Narrow the list</h3><p>For example, show only items marked In progress.</p><span class="map-line"></span></div>
    <div class="map-card map-list"><span class="map-icon">▤</span><span class="map-label">CHOOSE COLUMNS</span><h3>Keep it focused</h3><p>Show the details people need, such as owner and status.</p><span class="map-line"></span></div>
  </div>
  <p>Think of a view as a saved lens, not a second list. Microsoft explains that a view can keep its own columns, sort, filter, and grouping choices in its guide to <a href="https://support.microsoft.com/en-us/sharepoint/lists/data-and-lists/create-change-or-delete-a-view-of-a-list-or-library">creating, changing, or deleting a list or library view</a>.</p>
</section>

<section class="article-step reveal" id="quick-view">
  <div class="step-heading">
    <span class="step-number">02</span>
    <div><p class="step-kicker">START WITH A SMALL CHANGE</p><h2>Sort or filter for now</h2></div>
  </div>
  <p>Imagine a project action-tracker list with <b>Task</b>, <b>Owner</b>, <b>Status</b>, and <b>Due date</b> columns. To quickly find active work, filter Status to <b>In progress</b>, then sort Due date so the nearest date is first.</p>
  <div class="launch-sequence">
    <div><span>01</span><p>Open the list or library and find the column you want to use.</p></div>
    <div><span>02</span><p>Select the column heading. Choose a sort order, or choose <b>Filter by</b>, select a value, and apply it.</p></div>
    <div><span>03</span><p>Check the results. Clear the filter from the filter control when you want to see the full view again.</p></div>
  </div>
  <p>Sorting changes the order of items shown; filtering limits which matching items appear. Neither quick action creates a new copy. Microsoft’s guides cover <a href="https://support.microsoft.com/en-us/sharepoint/libraries/use-sorting-to-modify-a-sharepoint-view">sorting a view</a> and <a href="https://support.microsoft.com/en-us/sharepoint/data-and-lists/use-filtering-to-modify-a-sharepoint-view">filtering a view</a>.</p>
  <div class="tip-strip"><span>QUICK OR REUSABLE?</span><p>A one-time filter is handy for a quick check. If you expect to repeat it, save the arrangement as a view.</p></div>
</section>

<section class="article-step reveal" id="save-view">
  <div class="step-heading">
    <span class="step-number">03</span>
    <div><p class="step-kicker">KEEP A HELPFUL SETUP</p><h2>Save a view to reuse</h2></div>
  </div>
  <p>Once the list or library looks the way you want, save those choices under a clear name. For the example tracker, a view called <b>Open actions by due date</b> could filter out completed tasks and sort the remaining due dates.</p>
  <div class="site-choice" data-site-choice>
    <div class="choice-header"><span class="choice-pulse"></span><span>WHAT DO YOU NEED TODAY?</span><span class="choice-hint">CHOOSE ONE</span></div>
    <div class="choice-tabs" role="tablist" aria-label="Choose whether to use a quick sort or save a view">
      <button class="choice-tab is-active" id="goal-quick" type="button" role="tab" aria-selected="true" aria-controls="panel-quick" tabindex="0" data-goal="quick">Just a quick check</button>
      <button class="choice-tab" id="goal-reuse" type="button" role="tab" aria-selected="false" aria-controls="panel-reuse" tabindex="-1" data-goal="reuse">Use it again</button>
    </div>
    <div class="choice-panel" id="panel-quick" role="tabpanel" aria-labelledby="goal-quick" data-panel="quick">
      <span class="choice-type">KEEP IT TEMPORARY</span>
      <h3>Sort or filter, then keep working.</h3>
      <p>Use a column heading to change what you see. If you do not save the change as a view, you have not created a named view to return to.</p>
      <div class="choice-footer"><span>One-time need</span><span>→</span><span>Quick change</span></div>
    </div>
    <div class="choice-panel" id="panel-reuse" role="tabpanel" aria-labelledby="goal-reuse" data-panel="reuse" hidden>
      <span class="choice-type">SAVE A NAMED VIEW</span>
      <h3>Give the setup a useful name.</h3>
      <p>Open <b>View options</b> and choose <b>Save view as</b>. Enter a name that tells people what the view is for, then save it.</p>
      <div class="choice-footer"><span>Repeatable need</span><span>→</span><span>Saved view</span></div>
    </div>
    <p class="choice-footnote">Menus and available view types can vary. If you cannot save or edit a view, ask the list or library owner about your permissions.</p>
  </div>
  <p>In the current SharePoint experience, Microsoft documents <b>View options</b> and <b>Save view as</b> for lists and libraries. Its <a href="https://support.microsoft.com/en-us/sharepoint/lists/create-or-change-the-view-of-a-list">list view guide</a> also describes saving a view as public or private. The exact menu labels can differ as SharePoint updates.</p>
</section>

<section class="article-step reveal" id="choose-view">
  <div class="step-heading">
    <span class="step-number">04</span>
    <div><p class="step-kicker">NAME IT FOR THE PEOPLE USING IT</p><h2>Pick a personal or shared view</h2></div>
  </div>
  <p>When the save dialog offers a choice, use the audience to guide you:</p>
  <div class="role-cards">
    <div class="role-card role-owner"><span class="role-index">01</span><span class="role-glyph">◇</span><h3>Personal</h3><p>For your own recurring way of working with the list.</p><span class="role-access">JUST YOU</span></div>
    <div class="role-card role-member"><span class="role-index">02</span><span class="role-glyph">◈</span><h3>Public</h3><p>For a useful view other people who use the list can select.</p><span class="role-access">SHARED VIEW</span></div>
    <div class="role-card role-visitor"><span class="role-index">03</span><span class="role-glyph">?</span><h3>Not sure?</h3><p>Ask the list or library owner which views your team should use.</p><span class="role-access">CHECK FIRST</span></div>
  </div>
  <p>Public-view creation may require permission, and your screen may not show every option. Microsoft notes that available commands can differ with your experience and access. A view helps organize what appears; follow your organization’s guidance for who should create or change shared views.</p>
</section>

<section class="article-step reveal" id="troubleshoot">
  <div class="step-heading">
    <span class="step-number">05</span>
    <div><p class="step-kicker">CHECK BEFORE CHANGING SETTINGS</p><h2>When a view looks different</h2></div>
  </div>
  <p>If the menu or results do not match these steps, try these checks before changing columns or settings:</p>
  <div class="launch-sequence">
    <div><span>01</span><p><b>Look for an active filter.</b> Clear it to see whether more items appear.</p></div>
    <div><span>02</span><p><b>Check the current view name.</b> You may be looking at a different saved view than expected.</p></div>
    <div><span>03</span><p><b>Check your permissions.</b> Some options may be unavailable if you cannot create or edit views.</p></div>
    <div><span>04</span><p><b>Ask the owner about large lists.</b> A filter on a large list may need an indexed column or another configuration; do not change list settings unless you know what they do.</p></div>
  </div>
  <p>SharePoint’s menus and updates can roll out at different times. Microsoft’s view guide notes that options can vary by experience. If your screen differs, use the current on-screen instructions or ask your site or list owner.</p>
</section>

<section class="article-step reveal" id="checklist">
  <div class="step-heading">
    <span class="step-number">06</span>
    <div><p class="step-kicker">BEFORE YOU SAVE</p><h2>Check that the view will help</h2></div>
  </div>
  <p>Use this quick check before saving a view for yourself or other people:</p>
  <div class="launch-checklist" data-launch-checklist data-check-incomplete="A clear name and a quick test make a view easier to reuse." data-check-complete="Your view is named, tested, and ready to reuse.">
    <div class="checklist-top">
      <div><span class="checklist-label">VIEW CHECK</span><h3>Make it useful.</h3></div>
      <div class="checklist-progress"><span data-check-count>0 OF 5 COMPLETE</span><div class="check-progress-track"><i data-check-progress></i></div></div>
    </div>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">I chose columns people need to see.</span><span class="check-number">01</span></label>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">The filter shows the items I expect.</span><span class="check-number">02</span></label>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">The sort order makes the next step easier.</span><span class="check-number">03</span></label>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">The name explains what the view is for.</span><span class="check-number">04</span></label>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">I know whether the view is personal or public.</span><span class="check-number">05</span></label>
    <p class="checklist-finish" data-check-finish aria-live="polite">A clear name and a quick test make a view easier to reuse.</p>
  </div>
</section>

<div class="article-takeaway reveal">
  <span class="takeaway-mark" aria-hidden="true">✳</span>
  <div><span class="takeaway-label">REMEMBER</span><p>Sort or filter to find something now. Save a clearly named view when you want to use that arrangement again.</p></div>
</div>

<section class="article-references reveal" aria-labelledby="references-heading">
  <p class="step-kicker">GO DEEPER</p>
  <h2 id="references-heading">Official references</h2>
  <a href="https://support.microsoft.com/en-us/sharepoint/lists/data-and-lists/create-change-or-delete-a-view-of-a-list-or-library"><span>01</span><b>Create, change, or delete a view of a list or library</b><i aria-hidden="true">↗</i></a>
  <a href="https://support.microsoft.com/en-us/sharepoint/lists/create-or-change-the-view-of-a-list"><span>02</span><b>Create or change the view of a list</b><i aria-hidden="true">↗</i></a>
  <a href="https://support.microsoft.com/en-us/sharepoint/libraries/create-a-custom-view-of-a-document-library"><span>03</span><b>Create a custom view of a document library</b><i aria-hidden="true">↗</i></a>
  <a href="https://support.microsoft.com/en-us/sharepoint/libraries/use-sorting-to-modify-a-sharepoint-view"><span>04</span><b>Use sorting to modify a SharePoint view</b><i aria-hidden="true">↗</i></a>
  <a href="https://support.microsoft.com/en-us/sharepoint/data-and-lists/use-filtering-to-modify-a-sharepoint-view"><span>05</span><b>Use filtering to modify a SharePoint view</b><i aria-hidden="true">↗</i></a>
  <p class="reference-note">SharePoint menus, permissions, and available options can vary by organization, list or library, and product updates. Follow your organization’s rules and check Microsoft’s current instructions.</p>
</section>
