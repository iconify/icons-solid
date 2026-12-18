import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qleos3peq.css';
import '../../css/o/owpztgblr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qleos3peq"/><path class="owpztgblr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:scale-bar"} {...others} />);
}

export default Component;
