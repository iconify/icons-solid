import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/k/ko_xdvbdw.css';
import '../../css/p/pbn06xipp.css';
import '../../css/k/ka3j5z-gq.css';
import '../../css/r/rsul3-bfh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ko_xdvbdw"/><path class="pbn06xipp"/><path class="ka3j5z-gq"/><path class="rsul3-bfh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:volcano"} {...others} />);
}

export default Component;
