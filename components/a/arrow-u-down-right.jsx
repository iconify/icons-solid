import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/khrt4pg9h.css';
import '../../css/r/rffa83p1b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="khrt4pg9h"/><path class="rffa83p1b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:arrow-u-down-right"} {...others} />);
}

export default Component;
