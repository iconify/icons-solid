import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh234736g.css';
import '../../css/b/bwx1z7blk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="nh234736g"/><path class="bwx1z7blk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:watermark"} {...others} />);
}

export default Component;
