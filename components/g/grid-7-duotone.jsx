import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/t/tlu8wub2l.css';
import '../../css/m/mh8g7abxm.css';
import '../../css/q/qwfz2_u9f.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/w/w6hf1hb4d.css';
import '../../css/m/mz_w9ybgf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="tlu8wub2l"/><path class="mh8g7abxm"/><path class="qwfz2_u9f"/></g><path class="g7faa2bnd"/><path class="w6hf1hb4d"/><path class="mz_w9ybgf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-7-duotone"} {...others} />);
}

export default Component;
