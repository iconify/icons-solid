import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/i8efyjg2p.css';
import '../../css/x/xmh86ebak.css';
import '../../css/n/n9p34obup.css';
import '../../css/r/rmp4ozmhk.css';
import '../../css/e/e7l52eglm.css';
import '../../css/s/skciagbnf.css';
import '../../css/u/uohhe_bgq.css';
import '../../css/y/yn_ud4b_a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="i8efyjg2p wm-k"/><path class="wm-k xmh86ebak"/><path class="n9p34obup wm-k"/><path class="rmp4ozmhk wm-k"/><path class="e7l52eglm wm-k"/><path class="skciagbnf wm-k"/><path class="uohhe_bgq wm-a"/><path class="wm-shine yn_ud4b_a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-lunar:avatar-dog"} {...others} />);
}

export default Component;
