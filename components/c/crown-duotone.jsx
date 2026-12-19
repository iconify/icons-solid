import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/v/vk6dkdr-p.css';
import '../../css/k/kgeqobxfr.css';
import '../../css/o/oj7lpde-p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="vk6dkdr-p"/><path class="kgeqobxfr"/></g><path class="oj7lpde-p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:crown-duotone"} {...others} />);
}

export default Component;
