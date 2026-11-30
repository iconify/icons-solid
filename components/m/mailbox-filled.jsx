import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/srpd6bbyz.css';
import '../../css/v/v4ywebtvq.css';
import '../../css/b/b-h2ps7gu.css';
import '../../css/l/lw4r80bvn.css';
import '../../css/s/swq7ocrat.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG0mf0zd5q" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="srpd6bbyz"/><path class="v4ywebtvq"/><path class="b-h2ps7gu"/></mask><g mask="url(#SVG0mf0zd5q)"><path class="lw4r80bvn"/><path class="swq7ocrat"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mailbox-filled"} {...others} />);
}

export default Component;
