import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/n8j4qgbdl.css';
import '../../css/x/x-k-e2bsf.css';
import '../../css/y/yndkbgu6z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="n8j4qgbdl"/><path class="n8j4qgbdl"/><path class="x-k-e2bsf"/><path class="yndkbgu6z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:badge-euro-duotone"} {...others} />);
}

export default Component;
