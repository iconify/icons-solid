import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e85mg4bvp.css';
import '../../css/c/c5n4sdbal.css';
import '../../css/m/mf93u0w6a.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="e85mg4bvp wm-k"/><path class="c5n4sdbal"/><path class="mf93u0w6a wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:pandal"} {...others} />);
}

export default Component;
