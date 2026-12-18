import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nh234736g.css';
import '../../css/y/yqjkuqb7d.css';
import '../../css/j/ja7dg5bjc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="nh234736g"/><rect class="yqjkuqb7d"/><line x1="8.5" x2="15.5" y1="14.25" y2="14.25"/><path class="ja7dg5bjc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:ticket-machine"} {...others} />);
}

export default Component;
