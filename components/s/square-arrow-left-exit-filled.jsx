import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/c/cker04boh.css';
import '../../css/k/kwsfw1bqo.css';
import '../../css/s/s55olbcqz.css';
import '../../css/f/fsr2z7bpd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVG6kjcBeop" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="cker04boh"/><path class="kwsfw1bqo"/></mask><g mask="url(#SVG6kjcBeop)"><path class="s55olbcqz"/></g><path class="fsr2z7bpd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:square-arrow-left-exit-filled"} {...others} />);
}

export default Component;
