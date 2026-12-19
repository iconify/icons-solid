import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/blbrmfb9y.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/m/mops0tbnz.css';
import '../../css/v/vg3lo64sd.css';
import '../../css/i/iyo_lub5b.css';
import '../../css/e/ezb3n0b5y.css';
import '../../css/v/v7thf-blw.css';
import '../../css/z/z5y2axbsm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="blbrmfb9y"/><g class="n52mgrb1s"><path class="mops0tbnz"/><path class="vg3lo64sd"/><path class="iyo_lub5b"/><path class="ezb3n0b5y"/></g><path class="v7thf-blw"/><path class="z5y2axbsm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-square-search-twotone"} {...others} />);
}

export default Component;
