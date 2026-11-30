import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/u/ug6l5hbun.css';
import '../../css/h/hh41wpkut.css';
import '../../css/y/ye6eiimje.css';
import '../../css/v/vw6dadc1g.css';
import '../../css/y/yx6y1epmi.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/y/yhm5wbswe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ug6l5hbun"/><path class="hh41wpkut"/><path class="ye6eiimje"/><path class="vw6dadc1g"/><path class="yx6y1epmi"/><path class="sxs-rfblv"/><path class="yhm5wbswe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:carton-off-duotone"} {...others} />);
}

export default Component;
