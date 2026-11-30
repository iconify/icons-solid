import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/d/dfwdacujx.css';
import '../../css/p/pvhw9nbov.css';
import '../../css/f/f-2uinjmn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGlSiPASKy" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="dfwdacujx"/></mask><g mask="url(#SVGlSiPASKy)"><path class="pvhw9nbov"/><path class="f-2uinjmn"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:scratch-blocks-filled"} {...others} />);
}

export default Component;
