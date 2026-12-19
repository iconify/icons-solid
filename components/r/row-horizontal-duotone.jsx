import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/k18eveboq.css';
import '../../css/y/yptuw06_e.css';
import '../../css/c/csu25ibol.css';
import '../../css/m/msm4q5bsy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="k18eveboq"/><path class="yptuw06_e"/></g><path class="csu25ibol"/><path class="msm4q5bsy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:row-horizontal-duotone"} {...others} />);
}

export default Component;
