import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sch7a0puy.css';
import '../../css/o/or1aiub4z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="sch7a0puy"/><path class="or1aiub4z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:money-wings"} {...others} />);
}

export default Component;
