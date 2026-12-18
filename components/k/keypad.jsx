import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/ji76vwbno.css';
import '../../css/y/yvgqmnmiy.css';
import '../../css/w/w0ybsbb5s.css';
import '../../css/x/x0ccpqkkn.css';
import '../../css/g/gbmtazb6n.css';
import '../../css/z/z-2esx-tx.css';
import '../../css/i/iv35s-b_m.css';
import '../../css/z/zi6qh7bri.css';
import '../../css/i/i5qkg6bgw.css';
import '../../css/n/nnofyfbts.css';
import '../../css/l/ldup5-bku.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ji76vwbno"/><circle class="yvgqmnmiy"/><circle class="w0ybsbb5s"/><circle class="x0ccpqkkn"/><circle class="gbmtazb6n"/><circle class="z-2esx-tx"/><circle class="iv35s-b_m"/><circle class="zi6qh7bri"/><circle class="i5qkg6bgw"/><circle class="nnofyfbts"/><circle class="ldup5-bku"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:keypad"} {...others} />);
}

export default Component;
