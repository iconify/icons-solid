import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/v/v5q7swfuh.css';
import '../../css/c/c6st_8b0y.css';
import '../../css/e/exsuamdhl.css';
import '../../css/s/s-nf2jbkk.css';
import '../../css/z/zfhcmtc2n.css';
import '../../css/d/d_qrmlsws.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><mask id="SVG6PNZQdUD" width="20" height="20" x="-2" y="-2" maskUnits="userSpaceOnUse"><rect class="v5q7swfuh"/><path class="c6st_8b0y"/></mask></defs><path transform="translate(-.664 -.664)scale(1.083)" class="exsuamdhl"/><g mask="url(#SVG6PNZQdUD)" transform="translate(-.664 -.664)scale(1.083)"><path class="s-nf2jbkk"/></g><path transform="translate(-.664 -.664)scale(1.083)" class="zfhcmtc2n"/><path transform="translate(-.664 -.664)scale(1.083)" class="d_qrmlsws"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:vault"} {...others} />);
}

export default Component;
