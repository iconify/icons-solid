import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ep6h7o-it.css';
import '../../css/w/w32e81ken.css';
import '../../css/k/ktv50kb0y.css';
import '../../css/i/i2vn4ewke.css';
import '../../css/p/p_8zr5b4k.css';
import '../../css/y/yrdj3qrtk.css';
import '../../css/m/mfnh-vbub.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ep6h7o-it"/><path class="w32e81ken"/><path class="ktv50kb0y"/></g><path class="i2vn4ewke"/><path class="p_8zr5b4k"/><path class="yrdj3qrtk"/><path class="mfnh-vbub"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ankr-ankr-duotone"} {...others} />);
}

export default Component;
