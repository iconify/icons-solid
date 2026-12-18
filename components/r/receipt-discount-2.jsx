import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/t/tn5-embbr.css';
import '../../css/u/uek50cowu.css';
import '../../css/z/zv833g55c.css';
import '../../css/u/u-486rk2w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="tn5-embbr"/><path class="uek50cowu"/><path class="zv833g55c"/><path class="u-486rk2w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:receipt-discount-2"} {...others} />);
}

export default Component;
