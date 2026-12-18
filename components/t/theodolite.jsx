import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u1w6hwb3q.css';
import '../../css/d/dn3m4sbxq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="u1w6hwb3q"/><path class="dn3m4sbxq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:theodolite"} {...others} />);
}

export default Component;
