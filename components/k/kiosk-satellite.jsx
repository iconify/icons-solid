import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xh_p2ccxq.css';
import '../../css/j/jcvnmcc3d.css';
import '../../css/i/iftaugbjp.css';
import '../../css/i/i11gxhbsc.css';
import '../../css/l/llho0r9lt.css';
import '../../css/a/a-oz7lbmg.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="xh_p2ccxq"/><path class="jcvnmcc3d"/><path class="iftaugbjp"/><path class="i11gxhbsc"/><path class="llho0r9lt"/><path class="a-oz7lbmg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:kiosk-satellite"} {...others} />);
}

export default Component;
