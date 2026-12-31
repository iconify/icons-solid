import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/bc1fd0lxe.css';
import '../../css/m/mm_wv7bbg.css';
import '../../css/u/u8ufvkjur.css';
import '../../css/q/qjztuk5lr.css';
import '../../css/r/r49sfcwxe.css';
import '../../css/q/q2um4yutd.css';
import '../../css/a/ayzh_bbeh.css';
import '../../css/g/gpqq6xb0f.css';
import '../../css/s/szyiznkwo.css';
import '../../css/t/tdx7qmbks.css';

const viewBox = {"width":512,"height":512};
const content = `<mask id="SVGqdEcMdXs"><circle class="bc1fd0lxe"/></mask><g mask="url(#SVGqdEcMdXs)"><path class="mm_wv7bbg"/><path class="u8ufvkjur"/><path class="qjztuk5lr"/><path class="r49sfcwxe"/><path class="q2um4yutd"/><path class="ayzh_bbeh"/><path class="gpqq6xb0f"/><path class="szyiznkwo"/><path class="tdx7qmbks"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"circle-flags:ca-ns"} {...others} />);
}

export default Component;
