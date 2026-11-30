import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/ooppsebwv.css';
import '../../css/h/h3ssz4brz.css';
import '../../css/b/bevs3ubkw.css';
import '../../css/j/j4_cfnb-t.css';
import '../../css/i/iphwh6h1s.css';
import '../../css/j/j-aosiyce.css';
import '../../css/h/hv2k37bnx.css';
import '../../css/n/nesecns4q.css';
import '../../css/e/e4-3avb0g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ooppsebwv"/><path class="h3ssz4brz"/><path class="bevs3ubkw"/><path class="j4_cfnb-t"/><path class="iphwh6h1s"/><path class="j-aosiyce"/><path class="hv2k37bnx"/><path class="nesecns4q"/><path class="e4-3avb0g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:grip"} {...others} />);
}

export default Component;
