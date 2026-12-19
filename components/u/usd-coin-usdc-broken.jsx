import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tkloodbgc.css';
import '../../css/g/gzuk99tqo.css';
import '../../css/y/ydm8blbtw.css';
import '../../css/u/u045w5bnz.css';
import '../../css/n/npexi2b6w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tkloodbgc"/><path class="gzuk99tqo"/><path class="ydm8blbtw"/><path class="u045w5bnz"/><path class="npexi2b6w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:usd-coin-usdc-broken"} {...others} />);
}

export default Component;
