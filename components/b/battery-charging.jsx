import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/m5-a-fbjt.css';
import '../../css/z/z3vnxe1gi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="m5-a-fbjt"/><path class="z3vnxe1gi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:battery-charging"} {...others} />);
}

export default Component;
