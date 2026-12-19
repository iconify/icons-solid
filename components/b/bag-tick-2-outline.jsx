import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/baejdvrqv.css';
import '../../css/v/vu82f80si.css';
import '../../css/p/pc-ft9b2y.css';
import '../../css/k/k8xyeseiz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="baejdvrqv"/><path class="vu82f80si"/><path class="pc-ft9b2y"/><path class="k8xyeseiz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:bag-tick-2-outline"} {...others} />);
}

export default Component;
