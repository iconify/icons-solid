import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/q/qsc5b6jii.css';
import '../../css/k/ko5fm3xur.css';
import '../../css/v/vl26ynpyw.css';
import '../../css/h/hwi2grb1w.css';
import '../../css/x/x-ch8e38i.css';
import '../../css/n/nmp2uzpdh.css';
import '../../css/t/tl3dfebyo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVGgmJTCb2W" width="36" height="36" x="-6" y="-6" maskUnits="userSpaceOnUse"><rect class="qsc5b6jii"/><path class="ko5fm3xur"/></mask></defs><g mask="url(#SVGgmJTCb2W)"><path class="vl26ynpyw"/></g><g mask="url(#SVGgmJTCb2W)"><path class="hwi2grb1w"/></g><path class="x-ch8e38i"/><path class="nmp2uzpdh"/><path class="tl3dfebyo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:bee"} {...others} />);
}

export default Component;
