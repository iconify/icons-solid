import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/j/jd86sun9z.css';
import '../../css/n/nphye9j3p.css';
import '../../css/x/xmcbcbbmh.css';
import '../../css/n/nse7qb04a.css';
import '../../css/j/jpkjap6tw.css';
import '../../css/r/rm160k7ow.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="jd86sun9z"/><path class="nphye9j3p"/><path class="xmcbcbbmh"/></g><path class="nse7qb04a"/><path class="jpkjap6tw"/><path class="rm160k7ow"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:warning-2-duotone"} {...others} />);
}

export default Component;
