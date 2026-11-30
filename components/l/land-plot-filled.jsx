import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dlewt6bcr.css';
import '../../css/o/o8sghnsfy.css';
import '../../css/s/suwe1yflm.css';
import '../../css/m/m3w7v2uro.css';
import '../../css/t/t2619b-rr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGRCXA7c0p" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dlewt6bcr"/><path class="o8sghnsfy"/></mask><g mask="url(#SVGRCXA7c0p)"><path class="suwe1yflm"/></g><path class="m3w7v2uro"/><path class="t2619b-rr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:land-plot-filled"} {...others} />);
}

export default Component;
