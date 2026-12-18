import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipq1z-bjh.css';
import '../../css/z/z_0ccxbke.css';
import '../../css/p/pv_dadxmp.css';
import '../../css/q/qx__f-i5u.css';
import '../../css/a/a-34xemrf.css';
import '../../css/v/vc1dz3yba.css';
import '../../css/k/kngkrjd_d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ipq1z-bjh"><path class="z_0ccxbke"/><path class="pv_dadxmp"/><path class="qx__f-i5u"/><path class="a-34xemrf"/><path class="vc1dz3yba"/><path class="kngkrjd_d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:broom"} {...others} />);
}

export default Component;
