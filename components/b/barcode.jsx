import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/telnpufym.css';
import '../../css/b/bm3k7objy.css';
import '../../css/q/qfg7-rbec.css';
import '../../css/m/mbkq-n7jr.css';
import '../../css/a/a5aer64-y.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="telnpufym"/><path class="bm3k7objy"/><path class="qfg7-rbec"/><path class="mbkq-n7jr"/><path class="a5aer64-y"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:barcode"} {...others} />);
}

export default Component;
