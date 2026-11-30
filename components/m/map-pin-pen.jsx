import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/o1zcxry3e.css';
import '../../css/y/yu1df4bku.css';
import '../../css/j/j-htu1e7b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="o1zcxry3e"/><path class="yu1df4bku"/><path class="j-htu1e7b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:map-pin-pen"} {...others} />);
}

export default Component;
