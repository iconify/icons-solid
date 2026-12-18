import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ub2judb9k.css';
import '../../css/q/q-zknwbsr.css';
import '../../css/j/jljm49bvh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ub2judb9k"/><path class="q-zknwbsr"/><path class="jljm49bvh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:logout-3"} {...others} />);
}

export default Component;
