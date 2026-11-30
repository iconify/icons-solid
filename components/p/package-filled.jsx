import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/z/zo9a0n59x.css';
import '../../css/c/cio6uybwj.css';
import '../../css/f/f_a0dvb7p.css';
import '../../css/q/qnseijaqk.css';
import '../../css/q/qqd0umb2r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGYoOdpG9x" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="zo9a0n59x"/><path class="cio6uybwj"/><path class="f_a0dvb7p"/></mask><g mask="url(#SVGYoOdpG9x)"><path class="qnseijaqk"/><path class="qqd0umb2r"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:package-filled"} {...others} />);
}

export default Component;
