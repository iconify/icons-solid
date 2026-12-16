import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fa6v1tljk.css';
import '../../css/r/rlx0gbcea.css';
import '../../css/z/zi8luk3ya.css';
import '../../css/i/iml03wb8x.css';
import '../../css/u/uw0a-eb5d.css';
import '../../css/q/q1r63hbhr.css';
import '../../css/v/vqijwn4gt.css';
import '../../css/p/pbbee50ft.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="fa6v1tljk wm-a"/><path class="rlx0gbcea wm-a"/><path class="wm-a zi8luk3ya"/><path class="iml03wb8x wm-k"/><path class="uw0a-eb5d wm-k"/><path class="q1r63hbhr wm-k"/><path class="vqijwn4gt wm-k"/><path class="pbbee50ft wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:volcano"} {...others} />);
}

export default Component;
