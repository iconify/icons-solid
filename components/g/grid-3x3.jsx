import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xppejxbig.css';
import '../../css/p/phvmdjblg.css';
import '../../css/k/kdafgexla.css';
import '../../css/t/t1ojtyb6n.css';
import '../../css/b/brpyebfyp.css';
import '../../css/w/wne3soj5u.css';
import '../../css/x/x4dosubbw.css';
import '../../css/d/dn5e8ezcd.css';
import '../../css/i/ivrhpkb_y.css';
import '../../css/z/ze5k6sb5l.css';
import '../../css/m/mnd-hpx3r.css';
import '../../css/z/zgp1fab1e.css';
import '../../css/k/km03ic_hu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-shadow xppejxbig"/><path class="phvmdjblg wm-k"/><path class="kdafgexla wm-k"/><path class="t1ojtyb6n wm-k"/><path class="brpyebfyp wm-k"/><path class="wm-k wne3soj5u"/><path class="wm-shine x4dosubbw"/><path class="dn5e8ezcd wm-a"/><path class="ivrhpkb_y wm-a"/><path class="wm-a ze5k6sb5l"/><path class="mnd-hpx3r wm-a"/><path class="wm-a zgp1fab1e"/><path class="km03ic_hu wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-luxe:grid-3x3"} {...others} />);
}

export default Component;
