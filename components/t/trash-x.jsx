import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/fnqqe5b5e.css';
import '../../css/o/oavb46-pc.css';
import '../../css/v/vo6utbmks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="fnqqe5b5e"/><path class="oavb46-pc wm-a"/><path class="vo6utbmks wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:trash-x"} {...others} />);
}

export default Component;
