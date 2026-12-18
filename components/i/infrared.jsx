import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/ry7n7vb5c.css';
import '../../css/h/hpk9s8kqr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ry7n7vb5c"/><line x1="7" x2="17" y1="17" y2="17"/><path class="hpk9s8kqr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:infrared"} {...others} />);
}

export default Component;
