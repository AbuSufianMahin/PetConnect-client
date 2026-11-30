import { LoginNote } from "./login-note";
import { MemberOnly } from "./member-only";
import { browseCampaigns, campaignMemberLinks } from "../nav-data";
import { PanelLink } from "./panel-link";

// Browsing is open to everyone; giving history and running a campaign need an account.
export function CampaignsPanel() {
  return (
    <div className="w-80">
      <ul>
        <PanelLink link={browseCampaigns} tile="bg-band-cool" />
      </ul>
      <div aria-hidden className="mx-3 my-1.5 h-px bg-border" />
      <MemberOnly guest={<LoginNote>Start a campaign or see your donations with an account.</LoginNote>}>
        <ul>
          {campaignMemberLinks.map((l) => (
            <PanelLink key={l.href} link={l} tile="bg-band-cool" described={false} />
          ))}
        </ul>
      </MemberOnly>
    </div>
  );
}
