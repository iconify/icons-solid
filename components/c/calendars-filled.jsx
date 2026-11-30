import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/rao47fksu.css';
import '../../css/f/f8qcl7bbp.css';
import '../../css/v/vp5d6kbfg.css';
import '../../css/x/xhoh5ub6f.css';
import '../../css/v/v3erjuijs.css';
import '../../css/g/g0sko_nvk.css';
import '../../css/d/dae-iqbwf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG6xCR8UCo" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="rao47fksu"/></mask><g mask="url(#SVG6xCR8UCo)"><path class="f8qcl7bbp"/><path class="vp5d6kbfg"/></g><path class="xhoh5ub6f"/><path class="v3erjuijs"/><path class="g0sko_nvk"/><path class="dae-iqbwf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:calendars-filled"} {...others} />);
}

export default Component;
