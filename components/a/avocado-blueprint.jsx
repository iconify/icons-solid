import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/m/m8xnbnbxy.css';
import '../../css/p/pjierpbhn.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/c/cg-bu_nay.css';
import '../../css/b/b1ei72ied.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="m8xnbnbxy wm-deco"/><path class="pjierpbhn wm-deco"/><path class="rbzq4bjzv wm-deco"/><path class="cg-bu_nay wm-k"/><path class="b1ei72ied wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:avocado-blueprint"} {...others} />);
}

export default Component;
