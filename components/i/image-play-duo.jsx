import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wc-vtepiv.css';
import '../../css/m/m5r77ibgn.css';
import '../../css/h/h97q2qb0d.css';
import '../../css/o/oo-y7iwpm.css';
import '../../css/s/sy7kpcbuo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="wc-vtepiv"/><path class="m5r77ibgn wm-s"/><path class="h97q2qb0d wm-s"/><path class="oo-y7iwpm"/><path class="sy7kpcbuo wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:image-play-duo"} {...others} />);
}

export default Component;
