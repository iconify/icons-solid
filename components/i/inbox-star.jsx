import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vdwp8xbjw.css';
import '../../css/m/mbwdwbcvt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="vdwp8xbjw"/><path class="mbwdwbcvt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:inbox-star"} {...others} />);
}

export default Component;
