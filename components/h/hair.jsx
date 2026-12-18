import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/eq__j1bsp.css';
import '../../css/n/n27xjc13d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="eq__j1bsp"/><path class="n27xjc13d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hair"} {...others} />);
}

export default Component;
