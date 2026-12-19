import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/htlt03btm.css';
import '../../css/w/wdba26r_i.css';
import '../../css/c/cq7evxbqd.css';
import '../../css/n/n5en__8gf.css';
import '../../css/j/jk-pf4bsz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="htlt03btm"/><path class="wdba26r_i"/><path class="cq7evxbqd"/></g><path class="n5en__8gf"/><path class="jk-pf4bsz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-low-2-duotone"} {...others} />);
}

export default Component;
