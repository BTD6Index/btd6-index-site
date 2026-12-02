export default function ModWarningBanner() {
    return <div className="warningBanner" role="alert">
        <strong>⚠️ Warning:</strong> Following the Version 58 update, ALL submissions in challenge editor must have full recordings. All mods, including cosmetic-only mods, are currently banned. For runs done in a real game, all submissions must record proof showing:
        <ol>
            <li>The victory screen and monkey money reward from CHIMPS.</li>
            <li>Going into settings (either before or in freeplay in the same run) showing that the mod button is not present.</li>
            <li>Clicking through all towers.</li>
        </ol>
        An example video of proof of a run is shown <a href="https://youtu.be/rJ3ou8OqRIU">here.</a>
    </div>;
}
