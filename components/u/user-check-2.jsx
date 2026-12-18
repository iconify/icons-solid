import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/prx551bsr.css';
import '../../css/m/ml5_x3arc.css';
import '../../css/u/ux5uo508u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="prx551bsr"/><path class="ml5_x3arc"/><path class="ux5uo508u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:user-check-2"} {...others} />);
}

export default Component;
