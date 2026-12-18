import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t1u36fboo.css';
import '../../css/a/a4b9fxbjr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="t1u36fboo"/><line x1="14.5" x2="14.5" y1="3.5" y2="5"/><path class="a4b9fxbjr"/><line x1="5" x2="10" y1="21" y2="21"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:street-lamp"} {...others} />);
}

export default Component;
