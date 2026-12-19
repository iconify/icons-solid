import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/g/gd9mftbcq.css';
import '../../css/c/cgcbw4b4n.css';
import '../../css/o/o3lghfbas.css';
import '../../css/c/cqhp25bam.css';
import '../../css/s/s8_geubzr.css';
import '../../css/w/wje4r-b6m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="gd9mftbcq"/><path class="cgcbw4b4n"/><path class="o3lghfbas"/><path class="cqhp25bam"/><path class="s8_geubzr"/><path class="wje4r-b6m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:watch-status-bulk"} {...others} />);
}

export default Component;
