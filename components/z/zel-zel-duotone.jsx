import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/w/w9083acmc.css';
import '../../css/s/ss3vzeb9l.css';
import '../../css/x/x6i9t0b1c.css';
import '../../css/x/x8w59ab8u.css';
import '../../css/l/liw6racjh.css';
import '../../css/l/lv6t8ab6o.css';
import '../../css/n/nnvt5hwvn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="w9083acmc"/><path class="ss3vzeb9l"/><path class="x6i9t0b1c"/></g><path class="x8w59ab8u"/><path class="liw6racjh"/><path class="lv6t8ab6o"/><path class="nnvt5hwvn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:zel-zel-duotone"} {...others} />);
}

export default Component;
