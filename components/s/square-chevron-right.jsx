import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/a/a0devuk2u.css';
import '../../css/t/tp0y-14nb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="a0devuk2u"/><path transform="matrix(.52 0 0 .52 5.76 5.76)" class="tp0y-14nb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:square-chevron-right"} {...others} />);
}

export default Component;
