import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sd5ojpbvm.css';
import '../../css/d/dsnhrp1wa.css';
import '../../css/j/ja5j19ffm.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><defs><clipPath id="SVGmemmKeis" clipPathUnits="userSpaceOnUse"><path class="sd5ojpbvm"/></clipPath></defs><path transform="translate(-.664 -.664)scale(1.083)" class="dsnhrp1wa"/><g clip-path="url(#SVGmemmKeis)" transform="translate(-.664 -.664)scale(1.083)"><path class="ja5j19ffm"/></g></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:send-horizontal"} {...others} />);
}

export default Component;
