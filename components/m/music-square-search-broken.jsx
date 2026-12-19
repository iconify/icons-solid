import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y7zjzobxm.css';
import '../../css/z/zn__lzbvd.css';
import '../../css/m/mops0tbnz.css';
import '../../css/k/k3x8h47no.css';
import '../../css/i/iyo_lub5b.css';
import '../../css/z/zpyje1gdp.css';
import '../../css/v/v7thf-blw.css';
import '../../css/z/z5y2axbsm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y7zjzobxm"/><path class="zn__lzbvd"/><path class="mops0tbnz"/><path class="k3x8h47no"/><path class="iyo_lub5b"/><path class="zpyje1gdp"/><path class="v7thf-blw"/><path class="z5y2axbsm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:music-square-search-broken"} {...others} />);
}

export default Component;
