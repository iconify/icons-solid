import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/z/z09_jkr6y.css';
import '../../css/h/hd5sn_bhh.css';
import '../../css/g/g4f7pz42g.css';
import '../../css/z/z4vspd0eb.css';
import '../../css/a/alzdyo9ol.css';
import '../../css/u/u8o2wwbff.css';
import '../../css/u/ux3cmdb3q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="z09_jkr6y"/><path class="hd5sn_bhh"/><path class="g4f7pz42g"/></g><path class="z4vspd0eb"/><path class="alzdyo9ol"/><path class="u8o2wwbff"/><path class="ux3cmdb3q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-search-duotone"} {...others} />);
}

export default Component;
