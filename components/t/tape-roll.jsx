import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/h/h8qdtnb0w.css';
import '../../css/e/ej_ab1nyo.css';
import '../../css/m/mqybz5g0r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="h8qdtnb0w"/><path class="ej_ab1nyo"/><path class="mqybz5g0r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:tape-roll"} {...others} />);
}

export default Component;
