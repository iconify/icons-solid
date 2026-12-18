import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iii8zubgi.css';
import '../../css/y/ys56k67iv.css';
import '../../css/u/ukyjbcb7j.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iii8zubgi"/><circle class="ys56k67iv"/><circle class="ukyjbcb7j"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bluetooth-connected"} {...others} />);
}

export default Component;
