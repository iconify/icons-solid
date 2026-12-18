import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fjwkatbnt.css';
import '../../css/k/kmhyeqb-w.css';
import '../../css/k/k14n1mg7n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fjwkatbnt"/><path class="kmhyeqb-w"/><path class="k14n1mg7n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:refresh-ccw"} {...others} />);
}

export default Component;
