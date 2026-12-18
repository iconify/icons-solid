import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/ddvgu8bvv.css';
import '../../css/d/dheh7abnx.css';
import '../../css/y/y5phrqh3t.css';
import '../../css/e/e63zdlbqa.css';
import '../../css/p/p7i_jjjxh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ddvgu8bvv"><path class="dheh7abnx"/><path class="y5phrqh3t"/><path class="e63zdlbqa"/><path class="p7i_jjjxh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cube-square"} {...others} />);
}

export default Component;
