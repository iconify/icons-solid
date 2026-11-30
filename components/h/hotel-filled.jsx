import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/vwmedyq8a.css';
import '../../css/b/b5mvvac8w.css';
import '../../css/g/g6zldl80w.css';
import '../../css/u/uns__-4vz.css';
import '../../css/k/ksdpi99is.css';
import '../../css/s/sggzmxwhw.css';
import '../../css/f/fngex6bvr.css';
import '../../css/x/x1dj83bew.css';
import '../../css/t/tezqu89rc.css';
import '../../css/w/w419hbcof.css';
import '../../css/a/aehrlhbbr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGQK31VbCD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vwmedyq8a"/><path class="b5mvvac8w"/><path class="g6zldl80w"/><path class="uns__-4vz"/><path class="ksdpi99is"/><path class="sggzmxwhw"/><path class="fngex6bvr"/><path class="x1dj83bew"/><path class="tezqu89rc"/></mask><g mask="url(#SVGQK31VbCD)"><path class="w419hbcof"/><path class="aehrlhbbr"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:hotel-filled"} {...others} />);
}

export default Component;
