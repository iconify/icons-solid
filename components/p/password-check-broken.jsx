import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h_3p3v29z.css';
import '../../css/b/bqw1bcdqo.css';
import '../../css/k/km2oxtbjm.css';
import '../../css/o/om4lnzbpu.css';
import '../../css/g/gpgsmcbcw.css';
import '../../css/u/ulprnablt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h_3p3v29z"/><path class="bqw1bcdqo"/><path class="km2oxtbjm"/><path class="om4lnzbpu"/><path class="gpgsmcbcw"/><path class="ulprnablt"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:password-check-broken"} {...others} />);
}

export default Component;
