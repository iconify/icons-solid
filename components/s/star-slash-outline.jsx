import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/rt9p640vp.css';
import '../../css/h/hzayoqs7g.css';
import '../../css/c/cir84wb_f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="rt9p640vp"/><path class="hzayoqs7g"/><path class="cir84wb_f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:star-slash-outline"} {...others} />);
}

export default Component;
