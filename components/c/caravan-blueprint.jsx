import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/l/lj2qkgfps.css';
import '../../css/h/hlyqy5b0e.css';
import '../../css/v/vs6a_abkg.css';
import '../../css/i/iff3kgz5n.css';
import '../../css/v/vg-j3jb8d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="lj2qkgfps wm-deco"/><path class="hlyqy5b0e wm-deco"/><path class="vs6a_abkg wm-deco"/><path class="iff3kgz5n wm-k"/><path class="vg-j3jb8d wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:caravan-blueprint"} {...others} />);
}

export default Component;
