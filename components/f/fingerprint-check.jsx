import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/glqdz3bbd.css';
import '../../css/f/fe6_tccpr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="glqdz3bbd"/><path class="fe6_tccpr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:fingerprint-check"} {...others} />);
}

export default Component;
