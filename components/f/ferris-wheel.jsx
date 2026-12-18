import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nrj6p8qat.css';
import '../../css/j/jryxoxjxa.css';
import '../../css/x/xxnq65bxe.css';
import '../../css/i/ic-w88i_d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="nrj6p8qat"><path class="jryxoxjxa"/><path class="xxnq65bxe"/><path class="ic-w88i_d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:ferris-wheel"} {...others} />);
}

export default Component;
