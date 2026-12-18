import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/h01tyzbfu.css';
import '../../css/t/tuq8ky9cp.css';
import '../../css/y/yjmcv4ccu.css';
import '../../css/m/mpv4n5s7i.css';
import '../../css/s/siabeyb_c.css';
import '../../css/e/e_wwmp7qj.css';
import '../../css/s/sjk8eu0xw.css';
import '../../css/d/dt946mb0q.css';
import '../../css/i/i_x2zzb7o.css';
import '../../css/n/njzucdc2p.css';
import '../../css/o/o-9he-bpx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="h01tyzbfu"><path class="tuq8ky9cp"/><path class="yjmcv4ccu"/><path class="mpv4n5s7i"/><path class="siabeyb_c"/><path class="e_wwmp7qj"/><path class="sjk8eu0xw"/><path class="dt946mb0q"/><path class="i_x2zzb7o"/><path class="njzucdc2p"/><path class="o-9he-bpx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:keyboard"} {...others} />);
}

export default Component;
