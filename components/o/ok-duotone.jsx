import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/i/ie0svcbtp.css';
import '../../css/k/kr6nc-kkf.css';
import '../../css/y/yzptvqt2u.css';
import '../../css/y/yu8usybml.css';
import '../../css/u/unlm0bclk.css';
import '../../css/e/e-ycsdbhc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="ie0svcbtp"/><path class="kr6nc-kkf"/></g><path class="yzptvqt2u"/><path class="yu8usybml"/><path class="unlm0bclk"/><path class="e-ycsdbhc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ok-duotone"} {...others} />);
}

export default Component;
