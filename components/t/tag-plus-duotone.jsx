import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/f7138qfhy.css';
import '../../css/w/wuj5f75nx.css';
import '../../css/s/sd8f_xjzq.css';
import '../../css/e/enh9l70xz.css';
import '../../css/y/ygx7o_pyy.css';
import '../../css/z/zgortn_yb.css';
import '../../css/o/onxctsb8c.css';
import '../../css/x/xc65j5c7r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="f7138qfhy"/><path class="wuj5f75nx"/><path class="sd8f_xjzq"/><path class="enh9l70xz"/><path class="ygx7o_pyy"/><path class="zgortn_yb"/><path class="onxctsb8c"/><path class="xc65j5c7r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:tag-plus-duotone"} {...others} />);
}

export default Component;
