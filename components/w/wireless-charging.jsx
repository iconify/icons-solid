import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/j7sepubxt.css';
import '../../css/u/ukrzc-t6s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="j7sepubxt"/><path class="ukrzc-t6s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:wireless-charging"} {...others} />);
}

export default Component;
