import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/r/runw2hbws.css';
import '../../css/q/qxtq_acbe.css';
import '../../css/r/rxpfu5b4s.css';
import '../../css/r/rqp9ptbmc.css';
import '../../css/t/tvo4jqbvm.css';
import '../../css/d/dz0jhdbwt.css';
import '../../css/q/q-8t8osaq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGVRehFLdt" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="runw2hbws"/><path class="qxtq_acbe"/></mask><g mask="url(#SVGVRehFLdt)"><path class="rxpfu5b4s"/><path class="rqp9ptbmc"/><path class="tvo4jqbvm"/></g><path class="dz0jhdbwt"/><path class="q-8t8osaq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:mail-clock-filled"} {...others} />);
}

export default Component;
