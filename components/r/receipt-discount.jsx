import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/p/p-km91b9a.css';
import '../../css/h/h_1h04brn.css';
import '../../css/z/zfxy5eb-e.css';
import '../../css/y/yt__j7b1z.css';
import '../../css/i/i3sjdqqdq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="p-km91b9a"/><path class="h_1h04brn"/><path class="zfxy5eb-e"/><path class="yt__j7b1z"/><path class="i3sjdqqdq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:receipt-discount"} {...others} />);
}

export default Component;
