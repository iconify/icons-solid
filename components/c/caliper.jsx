import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/cjyw1zbyz.css';
import '../../css/l/l9lgf6b8e.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="cjyw1zbyz"/><path class="l9lgf6b8e"/><line x1="7.5" x2="7.5" y1="4.5" y2="3"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:caliper"} {...others} />);
}

export default Component;
