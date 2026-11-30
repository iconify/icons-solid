import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/n/nxab-kxlu.css';
import '../../css/e/el0n_ccnv.css';
import '../../css/w/wew0vnk_n.css';
import '../../css/g/gtsw5xviq.css';
import '../../css/x/xao2ebc6f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="nxab-kxlu"/><path class="el0n_ccnv"/><path class="wew0vnk_n"/><path class="gtsw5xviq"/><path class="xao2ebc6f"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:barcode"} {...others} />);
}

export default Component;
