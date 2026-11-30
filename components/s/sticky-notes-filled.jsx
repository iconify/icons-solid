import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/s/s3vnnvtzf.css';
import '../../css/x/xpto75b9s.css';
import '../../css/p/pa7yzpbyc.css';
import '../../css/x/xzjj-9b2n.css';
import '../../css/s/srwmimt6b.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGRyWwwe8W" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="s3vnnvtzf"/></mask><g mask="url(#SVGRyWwwe8W)"><path class="xpto75b9s"/><path class="pa7yzpbyc"/></g><path class="xzjj-9b2n"/><path class="srwmimt6b"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:sticky-notes-filled"} {...others} />);
}

export default Component;
