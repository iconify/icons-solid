import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/q/q0sg9qblj.css';
import '../../css/r/r2ylu8pgj.css';
import '../../css/x/xvf5r5b6g.css';
import '../../css/m/mzjji4bqh.css';
import '../../css/q/qglccdb2p.css';
import '../../css/d/dwsna9_mt.css';
import '../../css/h/h0xde3bdy.css';
import '../../css/u/uwhei5xgt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="q0sg9qblj"/><path class="r2ylu8pgj"/><path class="xvf5r5b6g"/><path class="mzjji4bqh"/><path class="qglccdb2p"/><path class="dwsna9_mt"/><path class="h0xde3bdy"/><path class="uwhei5xgt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-bold"} {...others} />);
}

export default Component;
