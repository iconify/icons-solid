import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/e-3joab7g.css';
import '../../css/d/dv_f1sbdm.css';
import '../../css/q/q1plfr7-b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><rect class="e-3joab7g wm-k"/><path class="dv_f1sbdm wm-a"/><path class="q1plfr7-b wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:toaster"} {...others} />);
}

export default Component;
