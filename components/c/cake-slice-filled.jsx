import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dq0zlrpgu.css';
import '../../css/x/xhrb5abga.css';
import '../../css/e/eehxxnbrl.css';
import '../../css/e/e3hk5689b.css';
import '../../css/q/qmcau5bza.css';
import '../../css/h/hnzy6qbxf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGFgPOSdSq" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dq0zlrpgu"/><path class="xhrb5abga"/></mask><g mask="url(#SVGFgPOSdSq)"><path class="eehxxnbrl"/><path class="e3hk5689b"/><path class="qmcau5bza"/></g><path class="hnzy6qbxf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:cake-slice-filled"} {...others} />);
}

export default Component;
