import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zp_0elb5l.css';
import '../../css/l/lfwzg8bra.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zp_0elb5l"/><path class="lfwzg8bra"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:countdown"} {...others} />);
}

export default Component;
