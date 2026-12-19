import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/n/n8-9a1nxv.css';
import '../../css/n/njepqe4qr.css';
import '../../css/s/s06rdfphz.css';
import '../../css/z/zr9zcmx3x.css';
import '../../css/c/czxttmbov.css';
import '../../css/q/qbsatyp0k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="n8-9a1nxv"/><path class="njepqe4qr"/><path class="s06rdfphz"/></g><path class="zr9zcmx3x"/><path class="czxttmbov"/><path class="qbsatyp0k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ram-duotone"} {...others} />);
}

export default Component;
