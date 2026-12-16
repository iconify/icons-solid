import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/cgkc6_b-r.css';
import '../../css/o/osas6gbwq.css';
import '../../css/r/rnanaeb1j.css';
import '../../css/e/e9l42-t6t.css';
import '../../css/o/ox2ld6g_h.css';
import '../../css/c/cj-ateb4i.css';
import '../../css/u/u2vy5jb5v.css';
import '../../css/m/miry6-e1q.css';
import '../../css/z/zbfow6bgp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="cgkc6_b-r"/><path class="osas6gbwq"/><path class="rnanaeb1j"/><path class="e9l42-t6t wm-shine"/><path class="ox2ld6g_h wm-k"/><path class="cj-ateb4i wm-a"/><path class="u2vy5jb5v"/><path class="miry6-e1q"/><path class="wm-shine zbfow6bgp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:taxi"} {...others} />);
}

export default Component;
