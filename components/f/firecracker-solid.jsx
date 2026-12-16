import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/s/szkypvv7m.css';
import '../../css/k/k2_995bpv.css';
import '../../css/f/fprhhkdxm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="szkypvv7m wm-k"/><path class="k2_995bpv wm-k"/><path class="fprhhkdxm wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:firecracker-solid"} {...others} />);
}

export default Component;
