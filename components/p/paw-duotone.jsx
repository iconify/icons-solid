import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/uw4f_5blx.css';
import '../../css/q/q80y2acmk.css';
import '../../css/x/x0-s-vb_k.css';
import '../../css/l/lxjj_qbwc.css';
import '../../css/y/y9umc3b8y.css';
import '../../css/z/z7bz5ccya.css';
import '../../css/r/rr0euzu6q.css';
import '../../css/e/ed0voj3hj.css';
import '../../css/a/a0lwfgb3b.css';
import '../../css/o/ollxtubmz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="uw4f_5blx"/><path class="q80y2acmk"/><path class="x0-s-vb_k"/><path class="lxjj_qbwc"/><path class="y9umc3b8y"/></g><path class="z7bz5ccya"/><path class="rr0euzu6q"/><path class="ed0voj3hj"/><path class="a0lwfgb3b"/><path class="ollxtubmz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:paw-duotone"} {...others} />);
}

export default Component;
