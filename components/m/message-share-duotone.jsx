import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/psb2aitkf.css';
import '../../css/q/q6qksvdut.css';
import '../../css/k/koby4eb5q.css';
import '../../css/c/cumwmg8it.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="psb2aitkf"/><path class="q6qksvdut"/><path class="koby4eb5q"/><path class="cumwmg8it"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:message-share-duotone"} {...others} />);
}

export default Component;
