import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/w/w_s0mfbjv.css';
import '../../css/m/m1wlphh3g.css';
import '../../css/r/rpqlxmb3u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="w_s0mfbjv"/><path class="m1wlphh3g"/></g><path class="rpqlxmb3u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:arrow-left-2-duotone"} {...others} />);
}

export default Component;
