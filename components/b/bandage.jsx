import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/e/edv1btx3f.css';
import '../../css/o/o128x0blu.css';
import '../../css/e/e_lzfho9o.css';
import '../../css/p/pg94iw5jn.css';
import '../../css/k/k6jexj-rv.css';
import '../../css/n/nt1_beotf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="edv1btx3f wm-shadow"/><path class="o128x0blu wm-shadow"/><path class="e_lzfho9o"/><path class="pg94iw5jn"/><path class="k6jexj-rv"/><path class="nt1_beotf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:bandage"} {...others} />);
}

export default Component;
