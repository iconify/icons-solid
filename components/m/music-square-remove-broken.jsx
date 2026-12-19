import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qgwpsqb-t.css';
import '../../css/m/mops0tbnz.css';
import '../../css/b/b4elb4ous.css';
import '../../css/i/iyo_lub5b.css';
import '../../css/p/pxbiusbbp.css';
import '../../css/d/d4wx4gpvs.css';
import '../../css/w/wg8vjcb6z.css';
import '../../css/c/c55zavr3r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qgwpsqb-t"/><path class="mops0tbnz"/><path class="b4elb4ous"/><path class="iyo_lub5b"/><path class="pxbiusbbp"/><path class="d4wx4gpvs"/><path class="wg8vjcb6z"/><path class="c55zavr3r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-square-remove-broken"} {...others} />);
}

export default Component;
