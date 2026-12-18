import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/f_ogyacxz.css';
import '../../css/m/m1ksi08eq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="f_ogyacxz"/><path class="m1ksi08eq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:yield-sign"} {...others} />);
}

export default Component;
