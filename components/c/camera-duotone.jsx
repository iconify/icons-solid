import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/d/d2wj_xbtz.css';
import '../../css/p/p__hmlbrf.css';
import '../../css/l/lql90bcan.css';
import '../../css/v/ve26q4blg.css';
import '../../css/i/i8gljx1je.css';
import '../../css/x/xxsj19zfv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="d2wj_xbtz"/><path class="p__hmlbrf"/><path class="lql90bcan"/></g><path class="ve26q4blg"/><path class="i8gljx1je"/><path class="xxsj19zfv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:camera-duotone"} {...others} />);
}

export default Component;
