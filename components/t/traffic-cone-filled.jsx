import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/h/hioevmo2b.css';
import '../../css/l/lhe-p1i6v.css';
import '../../css/p/puz6sfwgp.css';
import '../../css/s/sy8it_bih.css';
import '../../css/z/zwkom_bpq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGIHfLjnZw" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="hioevmo2b"/><path class="lhe-p1i6v"/></mask><g mask="url(#SVGIHfLjnZw)"><path class="puz6sfwgp"/><path class="sy8it_bih"/></g><path class="zwkom_bpq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:traffic-cone-filled"} {...others} />);
}

export default Component;
