import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/coyo_d80e.css';
import '../../css/q/q-1_qub4r.css';
import '../../css/u/up2wugy9l.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="coyo_d80e"/><path class="q-1_qub4r"/><path class="up2wugy9l"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:coin-bulk"} {...others} />);
}

export default Component;
