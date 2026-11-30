import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/bvpucrbbo.css';
import '../../css/f/fbotk9bnu.css';
import '../../css/x/xucpk897e.css';
import '../../css/t/t0cvikh6u.css';
import '../../css/p/p-jz6ug4q.css';
import '../../css/s/spqpqwblb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGQ1ho1cxu" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="bvpucrbbo"/><path class="fbotk9bnu"/></mask><g mask="url(#SVGQ1ho1cxu)"><path class="xucpk897e"/><path class="t0cvikh6u"/><path class="p-jz6ug4q"/></g><path class="spqpqwblb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:save-pen-filled"} {...others} />);
}

export default Component;
