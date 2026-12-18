import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dj_sli3za.css';
import '../../css/y/yu9il7bdq.css';
import '../../css/t/ter4dor6o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dj_sli3za"/><circle class="yu9il7bdq"/><path class="ter4dor6o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:smart-home"} {...others} />);
}

export default Component;
