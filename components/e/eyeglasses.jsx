import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/t8-ghjb0v.css';
import '../../css/z/zs5-wt12h.css';
import '../../css/s/sct907bfw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="t8-ghjb0v"/><circle class="zs5-wt12h"/><path class="sct907bfw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:eyeglasses"} {...others} />);
}

export default Component;
