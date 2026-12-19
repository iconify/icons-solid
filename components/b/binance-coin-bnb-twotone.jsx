import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l3xtuk_0z.css';
import '../../css/y/yi0efibua.css';
import '../../css/q/qxdvywbwu.css';
import '../../css/j/jpu803q2w.css';
import '../../css/h/hrmj34ras.css';
import '../../css/x/x80b_6h4w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="l3xtuk_0z"><path class="yi0efibua"/><path class="qxdvywbwu"/><path class="jpu803q2w"/><path class="hrmj34ras"/><path class="x80b_6h4w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:binance-coin-bnb-twotone"} {...others} />);
}

export default Component;
