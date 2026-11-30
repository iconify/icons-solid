import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y90hd9b3s.css';
import '../../css/g/gccu0mlra.css';
import '../../css/y/yh251lrhr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="y90hd9b3s"/><path class="gccu0mlra"/><path class="yh251lrhr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:round-corner-duotone"} {...others} />);
}

export default Component;
