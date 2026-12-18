import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/yvz9c8brq.css';
import '../../css/d/dwwu2gbvz.css';
import '../../css/u/u6h9loi4k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="yvz9c8brq"/><path class="dwwu2gbvz"/><path class="u6h9loi4k"/><line x1="12" x2="12" y1="15.5" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:podcast"} {...others} />);
}

export default Component;
