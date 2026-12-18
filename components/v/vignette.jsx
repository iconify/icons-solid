import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pnn08gg2t.css';
import '../../css/r/rgqwht-cq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="pnn08gg2t"/><path class="rgqwht-cq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:vignette"} {...others} />);
}

export default Component;
