import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/u/ueg0b3b-b.css';
import '../../css/d/d4g5gqbug.css';
import '../../css/g/g_f9uyg6x.css';
import '../../css/i/i-w67vk1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="ueg0b3b-b"/><path class="d4g5gqbug"/></g><path class="g_f9uyg6x"/><path class="i-w67vk1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:toggle-off-duotone"} {...others} />);
}

export default Component;
