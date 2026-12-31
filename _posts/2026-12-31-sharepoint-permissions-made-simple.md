---
layout: post
title: "SharePoint permissions made simple: who can see and edit?"
date: 2026-12-31 14:29:00 +0530
description: "A beginner-friendly guide to site roles, Microsoft 365 groups, sharing a single file, and checking access safely."
categories:
  - SharePoint Online
  - Permissions
toc:
  - id: roles
    title: Know the three roles
  - id: membership
    title: Manage membership
  - id: scope
    title: Choose the right scope
  - id: links
    title: Understand sharing links
  - id: troubleshoot
    title: When access goes wrong
  - id: checklist
    title: Safe-sharing checklist
---

<div class="article-opening reveal">
  <span class="opening-label">THE FIELD GUIDE</span>
  <p>SharePoint permissions decide two things: who can open something, and what they can do when they get there. This guide makes the basics easier to understand—without asking you to become an administrator.</p>
  <div class="opening-stats">
    <div><b>WHO</b><span>gets access</span></div>
    <div><b>WHAT</b><span>they can do</span></div>
    <div><b>WHERE</b><span>access applies</span></div>
  </div>
</div>

<section class="article-step reveal" id="roles">
  <div class="step-heading">
    <span class="step-number">01</span>
    <div><p class="step-kicker">START WITH THE BASICS</p><h2>Know the three common roles</h2></div>
  </div>
  <p>Many SharePoint sites use three familiar roles. Think of them as three different jobs—not three technical settings you need to memorize.</p>
  <div class="role-cards">
    <div class="role-card role-owner"><span class="role-index">01</span><span class="role-glyph">◇</span><h3>Owners</h3><p>Look after the site, manage membership, and make key changes.</p><span class="role-access">MANAGE</span></div>
    <div class="role-card role-member"><span class="role-index">02</span><span class="role-glyph">◈</span><h3>Members</h3><p>Add or edit files and information the team works on.</p><span class="role-access">CONTRIBUTE</span></div>
    <div class="role-card role-visitor"><span class="role-index">03</span><span class="role-glyph">◉</span><h3>Visitors</h3><p>Read the site and its content without changing it.</p><span class="role-access">READ</span></div>
  </div>
  <div class="permission-note"><span class="permission-lock">⌑</span><p><b>Easy rule:</b> give someone the least access they need to do their job. For example, a person reviewing a procedure may only need to read it; the person maintaining it needs edit access.</p></div>
  <p>These are common defaults, not a promise that every site is configured the same way. An owner or administrator can change settings, and a person may get access from more than one group. Microsoft’s <a href="https://learn.microsoft.com/en-us/sharepoint/understanding-permission-levels">permission-level guide</a> explains how roles and permissions fit together.</p>
</section>

<section class="article-step reveal" id="membership">
  <div class="step-heading">
    <span class="step-number">02</span>
    <div><p class="step-kicker">USE THE RIGHT DOOR</p><h2>Manage people where the site is managed</h2></div>
  </div>
  <p>The right place to add or remove a person depends on how the site was created:</p>
  <div class="content-map">
    <div class="map-card map-page"><span class="map-icon">T</span><span class="map-label">TEAM SITE CONNECTED TO TEAMS</span><h3>Use Teams</h3><p>Add or remove team members in Teams so membership stays in sync.</p><span class="map-line"></span></div>
    <div class="map-card map-library"><span class="map-icon">G</span><span class="map-label">OTHER TEAM SITES</span><h3>Use the group</h3><p>Many team sites use a Microsoft 365 group to manage members and owners.</p><span class="map-line"></span></div>
    <div class="map-card map-list"><span class="map-icon">S</span><span class="map-label">COMMUNICATION SITES</span><h3>Use site groups</h3><p>Manage Owners, Members, and Visitors through SharePoint.</p><span class="map-line"></span></div>
  </div>
  <p>A Microsoft 365 group is a shared membership list used by services such as SharePoint and Teams. Adding someone to a group-connected team site can also give them access to other connected services. For sites tied to a Teams private or shared channel, membership must be managed in Teams. The exact options depend on the site and your organization’s setup. See <a href="https://learn.microsoft.com/en-us/sharepoint/modern-experience-sharing-permissions">Microsoft’s SharePoint sharing and permissions guide</a> for details.</p>
</section>

<section class="article-step reveal" id="scope">
  <div class="step-heading">
    <span class="step-number">03</span>
    <div><p class="step-kicker">SHARE ONLY WHAT'S NEEDED</p><h2>Choose how much to share</h2></div>
  </div>
  <p>Before you grant access, ask: does this person need the whole site, or just one file? Pick the closer match:</p>
  <div class="site-choice" data-site-choice>
    <div class="choice-header"><span class="choice-pulse"></span><span>WHAT DOES THIS PERSON NEED?</span><span class="choice-hint">CHOOSE ONE</span></div>
    <div class="choice-tabs" role="tablist" aria-label="Choose the access needed">
      <button class="choice-tab is-active" id="goal-site" type="button" role="tab" aria-selected="true" aria-controls="panel-site" tabindex="0" data-goal="site">The whole workspace</button>
      <button class="choice-tab" id="goal-file" type="button" role="tab" aria-selected="false" aria-controls="panel-file" tabindex="-1" data-goal="file">One file or folder</button>
    </div>
    <div class="choice-panel" id="panel-site" role="tabpanel" aria-labelledby="goal-site" data-panel="site">
      <span class="choice-type">ADD THEM TO THE RIGHT SITE ROLE</span>
      <h3>For ongoing teamwork.</h3>
      <p>Use the team, Microsoft 365 group, or SharePoint site group that matches how the site is managed. Choose Member for editing or Visitor for reading, when those roles are available.</p>
      <div class="choice-footer"><span>Ongoing work</span><span>→</span><span>Site membership</span></div>
    </div>
    <div class="choice-panel" id="panel-file" role="tabpanel" aria-labelledby="goal-file" data-panel="file" hidden>
      <span class="choice-type">SHARE JUST THAT ITEM</span>
      <h3>For a specific review or handoff.</h3>
      <p>Share the individual file or folder with the intended people and choose view or edit access. This can create a special permission just for that item.</p>
      <div class="choice-footer"><span>One item</span><span>→</span><span>Item sharing</span></div>
    </div>
    <p class="choice-footnote">If you are unsure, ask the site owner before sharing. Your organization may limit the available choices.</p>
  </div>
  <div class="scope-map" aria-label="Permissions usually flow from the site to its contents">
    <div><span>01</span><b>Site</b><small>Shared workspace</small></div><i aria-hidden="true">↓</i>
    <div><span>02</span><b>Library or list</b><small>Files or tracked information</small></div><i aria-hidden="true">↓</i>
    <div><span>03</span><b>File or item</b><small>One specific piece of content</small></div>
  </div>
  <p>By default, access usually flows from the site down to its libraries, lists, and individual files. This is called <b>permission inheritance</b>. Changing access on one part can stop it inheriting from its parent. Sharing an individual item can also create a special permission for that item. That is useful for an exception, but many exceptions become hard to review. <a href="https://learn.microsoft.com/en-us/sharepoint/understanding-permission-levels">Microsoft explains how inheritance works</a>.</p>
</section>

<section class="article-step reveal" id="links">
  <div class="step-heading">
    <span class="step-number">04</span>
    <div><p class="step-kicker">CHECK THE LINK BEFORE SENDING</p><h2>Understand the sharing choices</h2></div>
  </div>
  <p>When you share a file or folder, SharePoint may offer different link types. Your organization can turn some of them off or choose a default for you.</p>
  <div class="link-type-grid">
    <div class="link-type link-anyone"><span>WIDEST ACCESS</span><h3>Anyone with the link</h3><p>Anyone who gets the link may be able to open it—even outside your organization. They may not need to sign in, and access may not be auditable.</p><b>Do not use for sensitive content.</b></div>
    <div class="link-type link-org"><span>INTERNAL ACCESS</span><h3>People in your organization</h3><p>People must sign in with an account from your organization. This is for internal sharing, not external partners.</p><b>Good for internal audiences.</b></div>
    <div class="link-type link-specific"><span>NAMED RECIPIENTS</span><h3>Specific people</h3><p>Only the people named on the link can use it, subject to your organization’s settings and sign-in requirements.</p><b>Good for targeted sharing.</b></div>
  </div>
  <div class="permission-note"><span class="permission-lock">⌑</span><p><b>Pause before sending:</b> check who can use the link, whether they can edit, and whether the file contains information that should stay internal. If the choice is unclear, ask your site owner or Microsoft 365 support team.</p></div>
</section>

<section class="article-step reveal" id="troubleshoot">
  <div class="step-heading">
    <span class="step-number">05</span>
    <div><p class="step-kicker">A QUICK WAY TO INVESTIGATE</p><h2>When someone cannot open something</h2></div>
  </div>
  <p>Try these checks in order. They solve many everyday access problems without changing lots of permissions:</p>
  <div class="launch-sequence">
    <div><span>01</span><p><b>Check the account.</b> Are they signed in with the work or school account that received access?</p></div>
    <div><span>02</span><p><b>Check the invitation.</b> Was the link sent to the same person or account that is trying to open it?</p></div>
    <div><span>03</span><p><b>Check the scope.</b> Were they given access to the site, the library, or only a different file?</p></div>
    <div><span>04</span><p><b>Check the source of membership.</b> If the site is connected to Teams, confirm their membership in Teams.</p></div>
    <div><span>05</span><p><b>Ask the owner to review it.</b> A unique file permission or organization policy may affect access.</p></div>
  </div>
  <p>Avoid fixing one person's access by making an entire site public or changing permissions broadly. Ask the site owner to check the smallest location that needs a change.</p>
</section>

<section class="article-step reveal" id="checklist">
  <div class="step-heading">
    <span class="step-number">06</span>
    <div><p class="step-kicker">BEFORE YOU SHARE</p><h2>Use this quick safety check</h2></div>
  </div>
  <p>Check off the items that apply before inviting people or sending a file link:</p>
  <div class="launch-checklist" data-launch-checklist>
    <div class="checklist-top">
      <div><span class="checklist-label">ACCESS CHECK</span><h3>Share with confidence.</h3></div>
      <div class="checklist-progress"><span data-check-count>0 OF 6 COMPLETE</span><div class="check-progress-track"><i data-check-progress></i></div></div>
    </div>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">I know whether they need the site or just one file.</span><span class="check-number">01</span></label>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">I chose view or edit access intentionally.</span><span class="check-number">02</span></label>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">I selected the right people or group.</span><span class="check-number">03</span></label>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">The link type fits the sensitivity of the content.</span><span class="check-number">04</span></label>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">External sharing is allowed when an outside person is involved.</span><span class="check-number">05</span></label>
    <label class="check-item"><input type="checkbox" data-launch-check><span class="check-box" aria-hidden="true">✓</span><span class="check-copy">I know who to ask if access does not work.</span><span class="check-number">06</span></label>
    <p class="checklist-finish" data-check-finish aria-live="polite">Start with the smallest access that gets the job done.</p>
  </div>
</section>

<div class="article-takeaway reveal">
  <span class="takeaway-mark" aria-hidden="true">✳</span>
  <div><span class="takeaway-label">REMEMBER</span><p>Give access at the right level, manage membership in the right place, and check the link before you send it.</p></div>
</div>

<section class="article-references reveal" aria-labelledby="references-heading">
  <p class="step-kicker">GO DEEPER</p>
  <h2 id="references-heading">Official references</h2>
  <a href="https://learn.microsoft.com/en-us/sharepoint/modern-experience-sharing-permissions"><span>01</span><b>Sharing and permissions in SharePoint</b><i aria-hidden="true">↗</i></a>
  <a href="https://learn.microsoft.com/en-us/sharepoint/understanding-permission-levels"><span>02</span><b>Understanding permission levels in SharePoint</b><i aria-hidden="true">↗</i></a>
  <p class="reference-note">Sharing options and labels can vary by site type, organization settings, and Microsoft 365 updates. Follow your organization’s policies and current Microsoft guidance.</p>
</section>
