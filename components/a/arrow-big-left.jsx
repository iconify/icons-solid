import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/y2f024bxl.css';
import '../../css/z/z2xyrabdp.css';
import '../../css/a/aqke_mb3w.css';
import '../../css/a/a8sn8nn5a.css';
import '../../css/s/salhj3yon.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k y2f024bxl"/><path class="wm-k z2xyrabdp"/><path class="aqke_mb3w wm-k"/><path class="a8sn8nn5a wm-k"/><path class="salhj3yon wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:arrow-big-left"} {...others} />);
}

export default Component;
