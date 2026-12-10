import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v72wjjzip.css';
import '../../css/e/edeebi6pm.css';
import '../../css/g/gk7g3mb3n.css';
import '../../css/w/wd35rcbtb.css';
import '../../css/u/uot8sl8xm.css';
import '../../css/o/oyw626-qf.css';
import '../../css/n/n1mjunbsu.css';
import '../../css/q/qwmjm4bkz.css';
import '../../css/c/cebxl8e1z.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="v72wjjzip"/><path class="edeebi6pm"/><circle class="gk7g3mb3n"/><path class="wd35rcbtb"/><path class="uot8sl8xm"/><path class="oyw626-qf"/><g transform="translate(-11.8 182.4)scale(.68267)" class="n1mjunbsu"><path id="SVGaWVNfbKX" class="qwmjm4bkz"/><path class="cebxl8e1z"/><use width="100%" height="100%" x="2.5" y="269.1" href="#SVGaWVNfbKX"/><use width="100%" height="100%" x="-112.1" y="123.2" href="#SVGaWVNfbKX"/><use width="100%" height="100%" x="108.4" y="85" href="#SVGaWVNfbKX"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cx-1x1"} {...others} />);
}

export default Component;
