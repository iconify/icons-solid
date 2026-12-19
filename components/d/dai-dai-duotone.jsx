import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/v/vmob4gdwj.css';
import '../../css/y/yt52l-vof.css';
import '../../css/m/m-wno-b6v.css';
import '../../css/b/bh1v72iad.css';
import '../../css/i/is6mv9byh.css';
import '../../css/x/x6s0albgk.css';
import '../../css/i/imt6macle.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="vmob4gdwj"/><path class="yt52l-vof"/><path class="m-wno-b6v"/></g><path class="bh1v72iad"/><path class="is6mv9byh"/><path class="x6s0albgk"/><path class="imt6macle"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:dai-dai-duotone"} {...others} />);
}

export default Component;
