import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/ymsh4jbls.css';
import '../../css/x/x5y1bqh-q.css';
import '../../css/t/t8-4j7c2p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ymsh4jbls"/><path class="wm-a x5y1bqh-q"/><path class="t8-4j7c2p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:postcard-duo"} {...others} />);
}

export default Component;
