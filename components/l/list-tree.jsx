import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xx0vye5gm.css';
import '../../css/f/fzniyrd-g.css';
import '../../css/a/a_y7txj-t.css';
import '../../css/q/qv3f_g9ac.css';
import '../../css/k/ktoa1kbqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="xn5eo9bqs"><path class="xx0vye5gm"/><path class="fzniyrd-g"/><path class="a_y7txj-t"/><path class="qv3f_g9ac"/><path class="ktoa1kbqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"matita:list-tree"} {...others} />);
}

export default Component;
