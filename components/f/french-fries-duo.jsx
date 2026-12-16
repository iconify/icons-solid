import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mu460-dgv.css';
import '../../css/o/oqj7czs9o.css';
import '../../css/m/m3bw9tbaa.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="mu460-dgv"/><path class="oqj7czs9o wm-a"/><path class="m3bw9tbaa"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:french-fries-duo"} {...others} />);
}

export default Component;
