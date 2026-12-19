import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d65zxfb6r.css';
import '../../css/x/xynobdbpg.css';
import '../../css/t/tplk-bvai.css';
import '../../css/a/a4_umgbtc.css';
import '../../css/t/txwnuzkvj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d65zxfb6r"/><path class="xynobdbpg"/><path class="tplk-bvai"/><path class="a4_umgbtc"/><path class="txwnuzkvj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:pet-bold"} {...others} />);
}

export default Component;
