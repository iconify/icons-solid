import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/u/uq8efac4c.css';
import '../../css/v/vuwt7o5yj.css';
import '../../css/e/e8bu42bsf.css';
import '../../css/c/cp_ab8bvq.css';
import '../../css/o/o1tt50b3v.css';
import '../../css/v/vjc0jibin.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="uq8efac4c"/><path class="vuwt7o5yj"/><path class="e8bu42bsf wm-shine"/><path class="cp_ab8bvq wm-k"/><path class="o1tt50b3v wm-a"/><path class="vjc0jibin wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:telescope"} {...others} />);
}

export default Component;
