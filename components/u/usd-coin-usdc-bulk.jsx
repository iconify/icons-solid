import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/ap2ilbblh.css';
import '../../css/t/tvsbyrbbm.css';
import '../../css/h/h3kpgcclw.css';
import '../../css/x/xntfvu0mx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="ap2ilbblh"/><path class="tvsbyrbbm"/><path class="h3kpgcclw"/><path class="xntfvu0mx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:usd-coin-usdc-bulk"} {...others} />);
}

export default Component;
