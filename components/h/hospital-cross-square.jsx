import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/a/a0devuk2u.css';
import '../../css/p/p4x9vmytp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="a0devuk2u"/><path transform="matrix(.56 0 0 .56 5.28 5.28)" class="p4x9vmytp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:hospital-cross-square"} {...others} />);
}

export default Component;
