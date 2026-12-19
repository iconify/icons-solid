import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rdky6acza.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/o8i01xbxz.css';
import '../../css/p/pov_ehbdu.css';
import '../../css/l/lu5gijbri.css';
import '../../css/z/zl3gdkb7o.css';
import '../../css/h/hfiu4-58d.css';
import '../../css/j/jt_kpgb9t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rdky6acza"/><g class="n52mgrb1s"><path class="o8i01xbxz"/><path class="pov_ehbdu"/><path class="lu5gijbri"/><path class="zl3gdkb7o"/></g><path class="hfiu4-58d"/><path class="jt_kpgb9t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-edit-twotone"} {...others} />);
}

export default Component;
