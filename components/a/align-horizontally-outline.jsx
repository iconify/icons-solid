import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/ublmlfb3l.css';
import '../../css/s/sagvvcbjm.css';
import '../../css/i/in1_mmlsm.css';
import '../../css/j/jyhfuodjv.css';
import '../../css/k/kony9tbqo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ublmlfb3l"/><path class="sagvvcbjm"/><path class="in1_mmlsm"/><path class="jyhfuodjv"/><path class="kony9tbqo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:align-horizontally-outline"} {...others} />);
}

export default Component;
