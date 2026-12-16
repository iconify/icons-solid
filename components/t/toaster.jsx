import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/h/hc7kko15j.css';
import '../../css/d/dimdjxbqk.css';
import '../../css/x/x5uyt7b4d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="hc7kko15j wm-k"/><path class="dimdjxbqk wm-a"/><path class="wm-s x5uyt7b4d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:toaster"} {...others} />);
}

export default Component;
