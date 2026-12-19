import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ep8z0vqww.css';
import '../../css/c/ck611y6rm.css';
import '../../css/v/v0r7s0f6c.css';
import '../../css/x/x7814_ufr.css';
import '../../css/v/vt-t7r9_p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ep8z0vqww"/><path class="ck611y6rm"/></g><path class="v0r7s0f6c"/><path class="x7814_ufr"/><path class="vt-t7r9_p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:export-2-duotone"} {...others} />);
}

export default Component;
