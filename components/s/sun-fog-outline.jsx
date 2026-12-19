import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mz_j_bbmi.css';
import '../../css/a/a9dq6pmrh.css';
import '../../css/s/sm-76hbtl.css';
import '../../css/t/tgf0rdbox.css';
import '../../css/l/l3l2d1p_j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mz_j_bbmi"/><path class="a9dq6pmrh"/><path class="sm-76hbtl"/><path class="tgf0rdbox"/><path class="l3l2d1p_j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sun-fog-outline"} {...others} />);
}

export default Component;
