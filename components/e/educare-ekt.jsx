import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/w/w_vrswb6g.css';
import '../../css/r/rp5mo95us.css';
import '../../css/z/z-k9xkoty.css';
import '../../css/a/av2w3nbrx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="w_vrswb6g"/><path class="rp5mo95us"/><path class="z-k9xkoty"/><path class="av2w3nbrx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:educare-ekt"} {...others} />);
}

export default Component;
