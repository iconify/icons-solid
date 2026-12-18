import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q_fuehauk.css';
import '../../css/q/qt42rt_vt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q_fuehauk"/><path class="qt42rt_vt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:precipitation"} {...others} />);
}

export default Component;
