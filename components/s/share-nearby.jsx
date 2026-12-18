import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jx0p4fbya.css';
import '../../css/z/z2iy75_jz.css';
import '../../css/l/lvr3_vtay.css';
import '../../css/t/txoooacra.css';
import '../../css/w/w2wlfi0fo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="jx0p4fbya"><path class="z2iy75_jz"/><path class="lvr3_vtay"/><path class="txoooacra"/><path class="w2wlfi0fo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:share-nearby"} {...others} />);
}

export default Component;
