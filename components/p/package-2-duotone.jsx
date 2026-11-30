import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f3pjwobct.css';
import '../../css/f/fnf6pdbdu.css';
import '../../css/c/czhtmcz8k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f3pjwobct"/><path class="fnf6pdbdu"/><path class="f3pjwobct"/><path class="czhtmcz8k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:package-2-duotone"} {...others} />);
}

export default Component;
