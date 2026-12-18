import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nip98s-pn.css';
import '../../css/z/z76mbvbau.css';
import '../../css/m/mtxo8wbct.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nip98s-pn"/><line x1="6" x2="12" y1="9.5" y2="9.5"/><rect class="z76mbvbau"/><path class="mtxo8wbct"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:cheque-upload"} {...others} />);
}

export default Component;
