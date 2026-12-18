import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i61z3eb5g.css';
import '../../css/c/czwc4wb9m.css';
import '../../css/v/vg496nb8q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i61z3eb5g"/><line x1="3" x2="21" y1="9" y2="9"/><path class="czwc4wb9m"/><line x1="9.5" x2="9.5" y1="9" y2="20.5"/><path class="vg496nb8q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:table-download"} {...others} />);
}

export default Component;
