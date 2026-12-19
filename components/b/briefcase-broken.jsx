import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/j7fmnlb4r.css';
import '../../css/z/zm1zb3biu.css';
import '../../css/i/io7crcb_y.css';
import '../../css/b/bhm3qrbub.css';
import '../../css/j/jvurcyxrq.css';
import '../../css/z/zozhfwluy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="j7fmnlb4r"><path class="zm1zb3biu"/><path class="io7crcb_y"/><path class="bhm3qrbub"/><path class="jvurcyxrq"/><path class="zozhfwluy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:briefcase-broken"} {...others} />);
}

export default Component;
