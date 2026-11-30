import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jsa60xbfx.css';
import '../../css/d/d1jgvqsuo.css';
import '../../css/q/qe9mywb7q.css';
import '../../css/l/lcf8j-but.css';
import '../../css/i/i1b595blc.css';
import '../../css/p/pi-ke8b9p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGQGD7PcuJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="jsa60xbfx"/></mask><g mask="url(#SVGQGD7PcuJ)"><path class="d1jgvqsuo"/><path class="qe9mywb7q"/><path class="lcf8j-but"/></g><path class="i1b595blc"/><path class="pi-ke8b9p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:swatches-filled"} {...others} />);
}

export default Component;
