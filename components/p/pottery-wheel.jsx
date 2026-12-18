import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c2lmlkb8o.css';
import '../../css/t/t4j6ybbcm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c2lmlkb8o"/><path class="t4j6ybbcm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:pottery-wheel"} {...others} />);
}

export default Component;
