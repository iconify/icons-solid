import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cypi79q4s.css';
import '../../css/q/q1wd-ab0i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="cypi79q4s"/><path class="q1wd-ab0i"/><line x1="11.25" x2="12.75" y1="3" y2="3"/><line x1="3" x2="3" y1="10.75" y2="12.25"/><line x1="21" x2="21" y1="10.75" y2="12.25"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:background-remove"} {...others} />);
}

export default Component;
