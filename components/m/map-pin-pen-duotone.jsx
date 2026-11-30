import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/d/ds772mhug.css';
import '../../css/y/yu1df4bku.css';
import '../../css/j/j-htu1e7b.css';
import '../../css/o/o1zcxry3e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ds772mhug"/><path class="yu1df4bku"/><path class="j-htu1e7b"/><path class="o1zcxry3e"/><path class="yu1df4bku"/><path class="j-htu1e7b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-pin-pen-duotone"} {...others} />);
}

export default Component;
