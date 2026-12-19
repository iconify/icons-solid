import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/i/ipp438bcn.css';
import '../../css/b/b9tw2cbdk.css';
import '../../css/p/p3htjbcqf.css';
import '../../css/v/vwv9l2ozq.css';
import '../../css/r/r2zibnbjz.css';
import '../../css/b/bh1v72iad.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="ipp438bcn"/><path class="b9tw2cbdk"/></g><path class="p3htjbcqf"/><path class="vwv9l2ozq"/><path class="r2zibnbjz"/><path class="bh1v72iad"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wanchain-wan-duotone"} {...others} />);
}

export default Component;
