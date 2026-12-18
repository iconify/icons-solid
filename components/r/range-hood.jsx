import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q7pna5tqj.css';
import '../../css/i/ifq16q3rl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q7pna5tqj"/><line x1="3.5" x2="20.5" y1="12.5" y2="12.5"/><path class="ifq16q3rl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:range-hood"} {...others} />);
}

export default Component;
