import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/f/f6joarbbh.css';
import '../../css/m/mck8s4ycj.css';
import '../../css/d/dk4d63bxl.css';
import '../../css/i/i-w67vk1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="f6joarbbh"/><path class="mck8s4ycj"/></g><path class="dk4d63bxl"/><path class="i-w67vk1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:toggle-on-duotone"} {...others} />);
}

export default Component;
