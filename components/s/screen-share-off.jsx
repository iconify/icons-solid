import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zzwky99oy.css';
import '../../css/z/zq20osxhg.css';
import '../../css/n/nm9spmb5j.css';
import '../../css/c/ctl1y3bmd.css';
import '../../css/n/nn7rqpb2r.css';
import '../../css/r/rmgh00tbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="d2kvgvbvc"><path class="wm-shadow zzwky99oy"/><path class="zq20osxhg"/><path class="nm9spmb5j"/><path class="ctl1y3bmd"/><path class="nn7rqpb2r"/><path class="rmgh00tbq wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-retro:screen-share-off"} {...others} />);
}

export default Component;
