import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/w/w2_v60bqd.css';
import '../../css/s/sefxsnbig.css';
import '../../css/w/w86yd1vyr.css';
import '../../css/p/pfduvtboa.css';
import '../../css/g/gfp9vn9og.css';
import '../../css/s/s9nciw7qz.css';
import '../../css/n/n1xnc4fyw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGYfIp8c0s" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="w2_v60bqd"/><path class="sefxsnbig"/><path class="w86yd1vyr"/><path class="pfduvtboa"/><path class="gfp9vn9og"/></mask><g mask="url(#SVGYfIp8c0s)"><path class="s9nciw7qz"/><path class="n1xnc4fyw"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:angry-filled"} {...others} />);
}

export default Component;
