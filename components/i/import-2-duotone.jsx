import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/e/ep8z0vqww.css';
import '../../css/z/zhezl5b6j.css';
import '../../css/v/v0r7s0f6c.css';
import '../../css/x/x1hktzbjc.css';
import '../../css/g/g2-4ywtis.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ep8z0vqww"/><path class="zhezl5b6j"/></g><path class="v0r7s0f6c"/><path class="x1hktzbjc"/><path class="g2-4ywtis"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:import-2-duotone"} {...others} />);
}

export default Component;
