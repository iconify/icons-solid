import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/juv_njbai.css';
import '../../css/k/kbyuv6_eo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="juv_njbai"/><path class="kbyuv6_eo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:biohazard"} {...others} />);
}

export default Component;
