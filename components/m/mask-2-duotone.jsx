import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/k/kcrcm09tn.css';
import '../../css/k/k8xvb2b1x.css';
import '../../css/o/oy1ngbcox.css';
import '../../css/a/ah2in0bfy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="kcrcm09tn"/><path class="k8xvb2b1x"/></g><path class="oy1ngbcox"/><path class="ah2in0bfy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mask-2-duotone"} {...others} />);
}

export default Component;
