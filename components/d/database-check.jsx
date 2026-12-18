import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/y92u-wd_w.css';
import '../../css/s/s-xpyac_b.css';
import '../../css/w/w__u4_o4n.css';
import '../../css/m/muj6r6b8x.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="y92u-wd_w"/><path class="s-xpyac_b"/><path class="w__u4_o4n"/><path class="muj6r6b8x"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:database-check"} {...others} />);
}

export default Component;
