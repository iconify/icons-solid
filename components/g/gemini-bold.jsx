import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uzsu8ojkd.css';
import '../../css/t/tygm_bcjw.css';
import '../../css/v/ve_9tyjzz.css';
import '../../css/f/fyswgsbty.css';
import '../../css/d/d-i9iwjgx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="uzsu8ojkd"/><path class="tygm_bcjw"/><path class="ve_9tyjzz"/><path class="fyswgsbty"/><path class="d-i9iwjgx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:gemini-bold"} {...others} />);
}

export default Component;
