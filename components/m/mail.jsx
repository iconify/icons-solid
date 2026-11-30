import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/i/iyl8ckb5g.css';
import '../../css/t/ttg452bci.css';
import '../../css/z/zkwf16bxx.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGUNXW2bfQ" clipPathUnits="userSpaceOnUse"><path class="iyl8ckb5g"/></clipPath></defs><path class="ttg452bci"/><g clip-path="url(#SVGUNXW2bfQ)"><path class="zkwf16bxx"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:mail"} {...others} />);
}

export default Component;
