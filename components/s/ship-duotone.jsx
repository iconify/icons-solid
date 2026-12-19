import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hz5q5hjkc.css';
import '../../css/p/pp0iqkblu.css';
import '../../css/o/ou8_i9boj.css';
import '../../css/p/pn1swvark.css';
import '../../css/g/g5g81tbrs.css';
import '../../css/a/aov1l-cpd.css';
import '../../css/n/n4rq49xks.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hz5q5hjkc"/><path class="pp0iqkblu"/><path class="ou8_i9boj"/></g><path class="pn1swvark"/><path class="g5g81tbrs"/><path class="aov1l-cpd"/><path class="n4rq49xks"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ship-duotone"} {...others} />);
}

export default Component;
