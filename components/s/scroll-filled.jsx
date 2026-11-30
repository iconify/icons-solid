import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/nxw1v4b4b.css';
import '../../css/i/igvg7d45r.css';
import '../../css/c/cn4od8bdx.css';
import '../../css/v/v7cxl3zwh.css';
import '../../css/e/ehw9fwbut.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG7ebh0KMD" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="nxw1v4b4b"/><path class="igvg7d45r"/></mask><g mask="url(#SVG7ebh0KMD)"><path class="cn4od8bdx"/></g><path class="v7cxl3zwh"/><path class="ehw9fwbut"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:scroll-filled"} {...others} />);
}

export default Component;
