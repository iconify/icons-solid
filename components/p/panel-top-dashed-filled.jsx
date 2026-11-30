import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/n/n48kg9idz.css';
import '../../css/m/mk0-wjzyr.css';
import '../../css/r/rc8zjpmdg.css';
import '../../css/g/ghfdf_55t.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGfd1rabbr" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="n48kg9idz"/><path class="mk0-wjzyr"/><path class="rc8zjpmdg"/><path class="ghfdf_55t"/></mask><g mask="url(#SVGfd1rabbr)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:panel-top-dashed-filled"} {...others} />);
}

export default Component;
