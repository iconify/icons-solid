import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/wmyd53bpv.css';
import '../../css/e/e21l9lblv.css';
import '../../css/r/rq2c39pdy.css';
import '../../css/e/ed0rbu8on.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="wmyd53bpv"/><path class="e21l9lblv"/><path class="rq2c39pdy"/><path class="ed0rbu8on"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:flash-broken"} {...others} />);
}

export default Component;
