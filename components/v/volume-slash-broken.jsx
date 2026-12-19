import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bpuw2rb1w.css';
import '../../css/y/yd02hkbrq.css';
import '../../css/z/zcup-3pfm.css';
import '../../css/h/hoei7ybaw.css';
import '../../css/q/qnad9jbpn.css';
import '../../css/f/fgnwjq8ne.css';
import '../../css/r/rsrhfac5n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bpuw2rb1w"/><path class="yd02hkbrq"/><path class="zcup-3pfm"/><path class="hoei7ybaw"/><path class="qnad9jbpn"/><path class="fgnwjq8ne"/><path class="rsrhfac5n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:volume-slash-broken"} {...others} />);
}

export default Component;
