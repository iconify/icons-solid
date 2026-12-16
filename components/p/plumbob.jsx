import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/kxht82mjx.css';
import '../../css/e/e_igys3gm.css';
import '../../css/v/vpxiv4n9o.css';
import '../../css/l/ldsnthbht.css';
import '../../css/y/y4qhbrbws.css';
import '../../css/q/qfmzolsec.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="kxht82mjx wm-shadow"/><path class="e_igys3gm wm-k"/><path class="vpxiv4n9o wm-k"/><path class="ldsnthbht wm-k"/><path class="wm-shine y4qhbrbws"/><path class="qfmzolsec wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:plumbob"} {...others} />);
}

export default Component;
