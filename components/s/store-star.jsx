import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o0dgs6bef.css';
import '../../css/q/qh0i4r1bx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o0dgs6bef"/><path class="qh0i4r1bx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:store-star"} {...others} />);
}

export default Component;
