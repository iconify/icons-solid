import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zzver1bzk.css';
import '../../css/w/w-03d_nqd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zzver1bzk"/><path class="w-03d_nqd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:toggle-on-broken"} {...others} />);
}

export default Component;
