import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/x/x-4au9b7i.css';
import '../../css/q/qj1axwypc.css';
import '../../css/x/xucbqc1sy.css';
import '../../css/w/wwg80xr7z.css';
import '../../css/e/e9mpo0bmd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGknyOdceg" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="x-4au9b7i"/></mask><g mask="url(#SVGknyOdceg)"><path class="qj1axwypc"/><path class="xucbqc1sy"/></g><path class="wwg80xr7z"/><path class="e9mpo0bmd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:view-filled"} {...others} />);
}

export default Component;
