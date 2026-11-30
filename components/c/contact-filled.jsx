import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/iw4n92ndj.css';
import '../../css/k/kdyp2obmd.css';
import '../../css/m/m0w9ellyr.css';
import '../../css/i/irrffbcbq.css';
import '../../css/m/mf24v3b9v.css';
import '../../css/r/r9ftplb1u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGBTpiJcGN" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="iw4n92ndj"/><path class="kdyp2obmd"/></mask><g mask="url(#SVGBTpiJcGN)"><path class="m0w9ellyr"/><path class="irrffbcbq"/></g><path class="mf24v3b9v"/><path class="r9ftplb1u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:contact-filled"} {...others} />);
}

export default Component;
