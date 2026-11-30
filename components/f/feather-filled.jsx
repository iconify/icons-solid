import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/b/byfca197p.css';
import '../../css/y/yiithxbiz.css';
import '../../css/m/mfcfv6bef.css';
import '../../css/j/j7qr17_te.css';
import '../../css/x/xbh8agc3x.css';
import '../../css/p/pbzeq4b1a.css';
import '../../css/e/e38t2ub2y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><mask id="SVGddsV1biZ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="byfca197p"/><path class="yiithxbiz"/></mask><mask id="SVGBRi0L9AF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="mfcfv6bef"/></mask><g mask="url(#SVGddsV1biZ)"><path class="j7qr17_te"/><path class="xbh8agc3x"/></g><g mask="url(#SVGBRi0L9AF)"><path class="pbzeq4b1a"/></g><g mask="url(#SVGBRi0L9AF)"><path class="e38t2ub2y"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:feather-filled"} {...others} />);
}

export default Component;
