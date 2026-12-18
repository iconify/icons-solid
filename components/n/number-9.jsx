import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy1-fi3tq.css';
import '../../css/h/h0rpb8fuu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="gy1-fi3tq"/><path class="h0rpb8fuu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:number-9"} {...others} />);
}

export default Component;
