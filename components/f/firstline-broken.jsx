import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rirfmy_4g.css';
import '../../css/h/hpmezjiwm.css';
import '../../css/f/fedpg_vtg.css';
import '../../css/l/l0a7r7bqe.css';
import '../../css/y/y2lr1p2xw.css';
import '../../css/r/rf7jg9cdp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rirfmy_4g"/><path class="hpmezjiwm"/><path class="fedpg_vtg"/><path class="l0a7r7bqe"/><path class="y2lr1p2xw"/><path class="rf7jg9cdp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:firstline-broken"} {...others} />);
}

export default Component;
