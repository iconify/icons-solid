import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/c/cz-po7b0i.css';
import '../../css/q/q0fmjm9dy.css';
import '../../css/x/xq1z-lb8e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="cz-po7b0i"/><path class="cz-po7b0i"/><path class="q0fmjm9dy"/><path class="xq1z-lb8e"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tags-duotone"} {...others} />);
}

export default Component;
