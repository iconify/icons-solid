import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wvrd0rjql.css';
import '../../css/q/qzuhzib6y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wvrd0rjql"/><rect class="qzuhzib6y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:leash"} {...others} />);
}

export default Component;
