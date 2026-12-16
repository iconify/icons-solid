import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/b/b2p0vkb5z.css';
import '../../css/b/bba5pcs-k.css';
import '../../css/g/g1f52zzdl.css';
import '../../css/p/pry0lnbdf.css';
import '../../css/x/x7_qthbjt.css';
import '../../css/t/trxeddbwd.css';
import '../../css/o/oxv_hxbdh.css';
import '../../css/k/k55d4gbqf.css';
import '../../css/k/kurkoq7te.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="b2p0vkb5z wm-k"/><path class="bba5pcs-k wm-k"/><path class="g1f52zzdl wm-k"/><path class="pry0lnbdf wm-shine"/><path class="wm-a x7_qthbjt"/><path class="trxeddbwd wm-s"/><path class="oxv_hxbdh wm-s"/><path class="k55d4gbqf wm-s"/><path class="kurkoq7te wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:cloud-lock"} {...others} />);
}

export default Component;
