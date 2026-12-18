import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/p/p5d-0pbnv.css';
import '../../css/t/tlmd5o5jm.css';
import '../../css/t/tcyax-nfr.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="p5d-0pbnv"/><path transform="matrix(.44 0 0 .44 6.72 6.72)" class="tlmd5o5jm"/><path transform="matrix(.44 0 0 .44 6.72 6.72)" class="tcyax-nfr"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:key-square"} {...others} />);
}

export default Component;
