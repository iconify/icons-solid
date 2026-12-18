import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/v-_-cbbkd.css';
import '../../css/v/ve122h8um.css';
import '../../css/m/mc56yh8hc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="v-_-cbbkd"/><path class="ve122h8um"/><path class="mc56yh8hc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rotate-cw-square"} {...others} />);
}

export default Component;
