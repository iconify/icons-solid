import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o8bk8_buj.css';
import '../../css/v/vl1e3obhy.css';
import '../../css/o/oqfv9rb9x.css';
import '../../css/w/w86mmpmor.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o8bk8_buj"/><path class="vl1e3obhy"/><path class="oqfv9rb9x"/><path class="w86mmpmor"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:door-closed-duotone"} {...others} />);
}

export default Component;
