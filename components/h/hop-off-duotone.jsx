import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/te0z33bfv.css';
import '../../css/v/vajb6df3r.css';
import '../../css/c/cxaputszw.css';
import '../../css/p/px89_mbbq.css';
import '../../css/u/uon8dbnrn.css';
import '../../css/j/j8etl5o4x.css';
import '../../css/l/lllymrwqi.css';
import '../../css/v/vnohgpnrf.css';
import '../../css/n/nplmgybmv.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="te0z33bfv"/><path class="vajb6df3r"/><path class="cxaputszw"/><path class="px89_mbbq"/><path class="uon8dbnrn"/><path class="j8etl5o4x"/><path class="lllymrwqi"/><path class="vnohgpnrf"/><path class="nplmgybmv"/><path class="sxs-rfblv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hop-off-duotone"} {...others} />);
}

export default Component;
