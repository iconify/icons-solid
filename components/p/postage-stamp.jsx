import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d3q1jgb7r.css';
import '../../css/b/bb2-uqo7b.css';
import '../../css/r/r0vug6brp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d3q1jgb7r"/><rect class="bb2-uqo7b"/><path class="r0vug6brp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:postage-stamp"} {...others} />);
}

export default Component;
