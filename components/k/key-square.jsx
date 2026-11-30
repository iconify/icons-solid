import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/y9tr6bcfx.css';
import '../../css/a/a0devuk2u.css';
import '../../css/r/roh3q6b2z.css';
import '../../css/z/zi5kysodw.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="y9tr6bcfx"><path class="a0devuk2u"/><path transform="matrix(.46 0 0 .46 6.48 6.48)" class="roh3q6b2z"/><path transform="matrix(.46 0 0 .46 6.48 6.48)" class="zi5kysodw"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:key-square"} {...others} />);
}

export default Component;
