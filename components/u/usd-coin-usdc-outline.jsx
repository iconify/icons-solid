import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bdiciq7gt.css';
import '../../css/m/mnltsjtcs.css';
import '../../css/d/d-89ij07u.css';
import '../../css/q/qmnkylrsg.css';
import '../../css/m/muh2glplc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="bdiciq7gt"/><path class="mnltsjtcs"/><path class="d-89ij07u"/><path class="qmnkylrsg"/><path class="muh2glplc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:usd-coin-usdc-outline"} {...others} />);
}

export default Component;
