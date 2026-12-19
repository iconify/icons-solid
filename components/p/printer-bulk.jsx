import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/digb74tpz.css';
import '../../css/x/x_4ttmd-x.css';
import '../../css/w/wctaq4a2g.css';
import '../../css/d/d5gjugbxk.css';
import '../../css/n/n4gu30r3t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="digb74tpz"/><path class="x_4ttmd-x"/><path class="wctaq4a2g"/><path class="d5gjugbxk"/><path class="n4gu30r3t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:printer-bulk"} {...others} />);
}

export default Component;
