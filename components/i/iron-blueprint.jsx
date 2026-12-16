import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/r/runeecbxb.css';
import '../../css/j/jl091ybta.css';
import '../../css/j/jh6evf9xk.css';
import '../../css/k/kka7g1suo.css';
import '../../css/g/gn36r-bzt.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="runeecbxb wm-deco"/><path class="jl091ybta wm-deco"/><path class="jh6evf9xk wm-k"/><circle class="kka7g1suo wm-k"/><path class="gn36r-bzt wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:iron-blueprint"} {...others} />);
}

export default Component;
