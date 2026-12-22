import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/j_r4jnijj.css';
import '../../css/c/c1n0sj2_a.css';
import '../../css/y/yui8opb7v.css';
import '../../css/l/l0ttiibpo.css';
import '../../css/s/syp1k2bxy.css';
import '../../css/x/xhi7f_izf.css';
import '../../css/y/ybjxa6bku.css';
import '../../css/m/m6k5lpb7l.css';
import '../../css/s/s2z2occpl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="j_r4jnijj"/><path class="c1n0sj2_a"/><path class="yui8opb7v"/><path class="l0ttiibpo"/><path class="syp1k2bxy"/><path class="xhi7f_izf"/><path class="ybjxa6bku"/><path class="m6k5lpb7l"/><path class="s2z2occpl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:sun-medium"} {...others} />);
}

export default Component;
