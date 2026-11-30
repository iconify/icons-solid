import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/vca6w1aer.css';
import '../../css/u/uo2gp_b6b.css';
import '../../css/y/y41w4yt_e.css';
import '../../css/i/iq_0vs8_m.css';
import '../../css/u/uedh6w4ln.css';
import '../../css/u/us1j5xbdh.css';
import '../../css/r/rc20j6byk.css';
import '../../css/s/sxs-rfblv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGCSMThepZ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vca6w1aer"/><path class="uo2gp_b6b"/></mask><mask id="SVGmXJDAMQx" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="y41w4yt_e"/></mask><g mask="url(#SVGCSMThepZ)"><path class="iq_0vs8_m"/></g><path class="uedh6w4ln"/><path class="us1j5xbdh"/><g mask="url(#SVGmXJDAMQx)"><path class="rc20j6byk"/></g><g mask="url(#SVGmXJDAMQx)"><path class="sxs-rfblv"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:power-off-filled"} {...others} />);
}

export default Component;
