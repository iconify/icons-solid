import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w7-2vbmmv.css';
import '../../css/o/osxg-vb4q.css';
import '../../css/t/t34jvph-w.css';
import '../../css/m/miwhhccct.css';
import '../../css/b/br56gub5z.css';
import '../../css/a/arntenb3y.css';
import '../../css/p/p4z3j6bmt.css';
import '../../css/d/d6ed8ebnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="w7-2vbmmv wm-k"/><path class="osxg-vb4q wm-deco"/><path class="t34jvph-w wm-k"/><path class="miwhhccct wm-k"/><path class="br56gub5z wm-shadow"/><path class="arntenb3y wm-shine"/><path class="p4z3j6bmt wm-shine"/><path class="d6ed8ebnx wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:folder-git"} {...others} />);
}

export default Component;
