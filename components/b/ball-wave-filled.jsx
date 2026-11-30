import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i0uv_gs3k.css';
import '../../css/x/x9chqz2wy.css';
import '../../css/w/w9hlx7bwi.css';
import '../../css/s/s56ivfbsu.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG8UmQ4dut" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i0uv_gs3k"/></mask><g mask="url(#SVG8UmQ4dut)"><path class="x9chqz2wy"/><path class="w9hlx7bwi"/></g><path class="s56ivfbsu"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:ball-wave-filled"} {...others} />);
}

export default Component;
