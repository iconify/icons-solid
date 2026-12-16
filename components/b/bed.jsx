import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/c/c462w-vxo.css';
import '../../css/h/h2vnma29s.css';
import '../../css/b/by2-m-los.css';
import '../../css/z/z-51rkbig.css';
import '../../css/w/w49ngccqq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="c462w-vxo"/><path class="h2vnma29s wm-shine"/><path class="by2-m-los wm-k"/><path class="wm-a z-51rkbig"/><path class="w49ngccqq wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:bed"} {...others} />);
}

export default Component;
