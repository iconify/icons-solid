import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/i/i-qs_1bjh.css';
import '../../css/v/vytrxbbhf.css';
import '../../css/i/i1aetpbce.css';
import '../../css/h/hrpnmqb4u.css';
import '../../css/t/twqv_fueo.css';
import '../../css/v/v6j3zm8-j.css';
import '../../css/s/sva7exqxj.css';
import '../../css/e/e1zq_dlal.css';
import '../../css/t/tbwq07bop.css';
import '../../css/u/uktc50b7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="i-qs_1bjh"/><path class="vytrxbbhf"/><path class="i1aetpbce"/><path class="hrpnmqb4u"/><path class="twqv_fueo"/><path class="v6j3zm8-j"/><path class="sva7exqxj"/><path class="e1zq_dlal"/><path class="tbwq07bop"/><path class="uktc50b7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:video-horizontal-bold"} {...others} />);
}

export default Component;
