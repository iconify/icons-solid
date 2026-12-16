import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/z/zr1zsr_2p.css';
import '../../css/e/eeonhfb3p.css';
import '../../css/p/pk3bx89ab.css';
import '../../css/r/rkqck7bif.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="wm-shadow zr1zsr_2p"/><path class="eeonhfb3p wm-shadow"/><path class="pk3bx89ab"/><path class="rkqck7bif"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:tombstone"} {...others} />);
}

export default Component;
