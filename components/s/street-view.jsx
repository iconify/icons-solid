import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/b5g6cpb9d.css';
import '../../css/b/by-jsacqk.css';
import '../../css/w/w7d-w7bwc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="b5g6cpb9d"/><path class="by-jsacqk"/><path class="w7d-w7bwc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:street-view"} {...others} />);
}

export default Component;
