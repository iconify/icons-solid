import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uk7d54b5x.css';
import '../../css/u/u8f3ykb1y.css';
import '../../css/p/pq_1_zhye.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uk7d54b5x"/><path class="u8f3ykb1y"/><path class="pq_1_zhye"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-square-bold"} {...others} />);
}

export default Component;
