import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/o/opmvx_dum.css';
import '../../css/q/qgavf1b6d.css';
import '../../css/k/krarszb5f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="opmvx_dum wm-a"/><path class="qgavf1b6d"/><path class="krarszb5f wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:sliders-horizontal-duo"} {...others} />);
}

export default Component;
