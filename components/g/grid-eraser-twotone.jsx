import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/rdky6acza.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/o/o8i01xbxz.css';
import '../../css/p/pov_ehbdu.css';
import '../../css/l/lu5gijbri.css';
import '../../css/z/zl3gdkb7o.css';
import '../../css/s/szb355bfk.css';
import '../../css/w/weesj-jyv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="rdky6acza"/><g class="n52mgrb1s"><path class="o8i01xbxz"/><path class="pov_ehbdu"/><path class="lu5gijbri"/><path class="zl3gdkb7o"/></g><path class="szb355bfk"/><path class="weesj-jyv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:grid-eraser-twotone"} {...others} />);
}

export default Component;
