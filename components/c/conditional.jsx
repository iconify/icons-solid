import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hybxk7b_o.css';
import '../../css/t/t4gx4xmxy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hybxk7b_o"/><path class="t4gx4xmxy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:conditional"} {...others} />);
}

export default Component;
