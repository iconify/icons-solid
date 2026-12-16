import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/m/m7uiy6jwo.css';
import '../../css/s/sxh2y4cne.css';
import '../../css/e/ev8fcobsm.css';
import '../../css/s/s4cv1yogt.css';
import '../../css/q/qxves5bfh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="m7uiy6jwo wm-k"/><path class="sxh2y4cne wm-k"/><path class="ev8fcobsm"/><path class="s4cv1yogt"/><path class="qxves5bfh wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:image-down"} {...others} />);
}

export default Component;
