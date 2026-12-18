import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y_2tvxhnv.css';
import '../../css/y/y2lb_wb9b.css';
import '../../css/m/m1s1cqbpz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y_2tvxhnv"/><circle class="y2lb_wb9b"/><path class="m1s1cqbpz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:tags"} {...others} />);
}

export default Component;
