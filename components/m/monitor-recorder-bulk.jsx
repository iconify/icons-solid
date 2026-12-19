import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bpj7nibzm.css';
import '../../css/c/cet680gst.css';
import '../../css/c/cq_l8k2tw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bpj7nibzm"/><path class="cet680gst"/><path class="cq_l8k2tw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:monitor-recorder-bulk"} {...others} />);
}

export default Component;
