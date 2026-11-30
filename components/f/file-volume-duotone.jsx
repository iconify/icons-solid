import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/gxfut8bpr.css';
import '../../css/r/rwmabpb2v.css';
import '../../css/m/milvkg3cv.css';
import '../../css/b/boz1ay-3b.css';
import '../../css/k/k1oyc_1rf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="gxfut8bpr"/><path class="rwmabpb2v"/><path class="milvkg3cv"/><path class="boz1ay-3b"/><path class="k1oyc_1rf"/><path class="rwmabpb2v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:file-volume-duotone"} {...others} />);
}

export default Component;
