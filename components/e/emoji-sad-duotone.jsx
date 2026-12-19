import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yfpcdpbak.css';
import '../../css/m/m5y5yle_s.css';
import '../../css/q/qdt906byc.css';
import '../../css/b/bjn6jmb8s.css';
import '../../css/g/g7faa2bnd.css';
import '../../css/f/feh_ny0gp.css';
import '../../css/n/nmbm3ks1a.css';
import '../../css/s/sezc9upyy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yfpcdpbak"/><path class="m5y5yle_s"/><path class="qdt906byc"/><path class="bjn6jmb8s"/></g><path class="g7faa2bnd"/><path class="feh_ny0gp"/><path class="nmbm3ks1a"/><path class="sezc9upyy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:emoji-sad-duotone"} {...others} />);
}

export default Component;
