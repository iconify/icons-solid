import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/y/ywed85k_n.css';
import '../../css/w/wdomd2bmg.css';
import '../../css/w/w3hg-nb3g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="ywed85k_n"/><path class="wdomd2bmg"/><path class="w3hg-nb3g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:music"} {...others} />);
}

export default Component;
