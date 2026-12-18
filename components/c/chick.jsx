import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tz1fc0b3h.css';
import '../../css/n/n-g5w935x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tz1fc0b3h"/><circle class="n-g5w935x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:chick"} {...others} />);
}

export default Component;
