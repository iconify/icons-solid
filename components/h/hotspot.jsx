import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k5cuun4bu.css';
import '../../css/o/o5__hii-l.css';
import '../../css/k/kqif1gbrr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="k5cuun4bu"/><circle class="o5__hii-l"/><path class="kqif1gbrr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:hotspot"} {...others} />);
}

export default Component;
