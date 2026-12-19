import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/pt3e88n4q.css';
import '../../css/o/o-dayfbms.css';
import '../../css/u/uuu2frbes.css';
import '../../css/q/qmn_xebek.css';
import '../../css/v/vtptw_g-q.css';
import '../../css/u/ue0xwcv1s.css';
import '../../css/c/c8hyfmbuy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="pt3e88n4q"/><path class="o-dayfbms"/><path class="uuu2frbes"/><path class="qmn_xebek"/><path class="vtptw_g-q"/><path class="ue0xwcv1s"/><path class="c8hyfmbuy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-down-outline"} {...others} />);
}

export default Component;
