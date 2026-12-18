import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w8r3s9m0q.css';
import '../../css/t/t4py-acdz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w8r3s9m0q"/><line x1="13.5" x2="20.5" y1="7" y2="7"/><path class="t4py-acdz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:math-operations"} {...others} />);
}

export default Component;
