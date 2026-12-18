import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v-v5t3pnu.css';
import '../../css/v/vwz05pb0j.css';
import '../../css/r/rjfw50bxp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="v-v5t3pnu"/><path class="vwz05pb0j"/><path class="rjfw50bxp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tin-can-phone"} {...others} />);
}

export default Component;
