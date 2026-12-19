import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/swhxccbhb.css';
import '../../css/c/cidikfavb.css';
import '../../css/z/zfcua5blt.css';
import '../../css/c/cr7xcywzq.css';
import '../../css/z/zzpwdmbdo.css';
import '../../css/e/er9zb-ban.css';
import '../../css/x/x2or2idab.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="swhxccbhb"/><path class="cidikfavb"/><path class="zfcua5blt"/><path class="cr7xcywzq"/><path class="zzpwdmbdo"/><path class="er9zb-ban"/><path class="x2or2idab"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:maximize-type-paragraph-character-broken"} {...others} />);
}

export default Component;
