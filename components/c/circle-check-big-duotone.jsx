import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/vkk9znb8e.css';
import '../../css/h/hjkp8vjuf.css';
import '../../css/u/uragy736b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="vkk9znb8e"/><path class="hjkp8vjuf"/><path class="uragy736b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:circle-check-big-duotone"} {...others} />);
}

export default Component;
