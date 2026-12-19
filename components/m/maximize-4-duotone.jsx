import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/t/tr4015bjw.css';
import '../../css/b/bxfxpebnl.css';
import '../../css/p/pn08ze3oz.css';
import '../../css/a/a_q89ubqg.css';
import '../../css/g/g-q_2dj9s.css';
import '../../css/t/tfhgfwbmp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="tr4015bjw"/><path class="bxfxpebnl"/></g><path class="pn08ze3oz"/><path class="a_q89ubqg"/><path class="g-q_2dj9s"/><path class="tfhgfwbmp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-4-duotone"} {...others} />);
}

export default Component;
