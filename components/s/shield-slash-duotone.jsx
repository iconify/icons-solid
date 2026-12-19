import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/s/s37qc2b5i.css';
import '../../css/i/if5ak5nun.css';
import '../../css/e/e4huvq9ck.css';
import '../../css/b/br0c-hbnh.css';
import '../../css/e/exz66sbgl.css';
import '../../css/n/nj5_1jday.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="s37qc2b5i"/><path class="if5ak5nun"/><path class="e4huvq9ck"/></g><path class="br0c-hbnh"/><path class="exz66sbgl"/><path class="nj5_1jday"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:shield-slash-duotone"} {...others} />);
}

export default Component;
