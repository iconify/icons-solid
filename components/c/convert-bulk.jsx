import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rh_4_-2ku.css';
import '../../css/h/hlavmiexm.css';
import '../../css/w/w5r0y6tec.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rh_4_-2ku"/><path class="hlavmiexm"/><path class="w5r0y6tec"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convert-bulk"} {...others} />);
}

export default Component;
