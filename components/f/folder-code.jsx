import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/x/xqc2cf-rr.css';
import '../../css/q/qvlexbbfw.css';
import '../../css/u/un3glhzxr.css';
import '../../css/c/c0va-ikna.css';
import '../../css/d/d763ivvny.css';
import '../../css/g/g0vy32y5n.css';
import '../../css/p/p4z3j6bmt.css';
import '../../css/d/d6ed8ebnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="wm-k xqc2cf-rr"/><path class="qvlexbbfw wm-deco"/><path class="un3glhzxr wm-k"/><path class="c0va-ikna wm-k"/><path class="d763ivvny wm-shadow"/><path class="g0vy32y5n wm-shine"/><path class="p4z3j6bmt wm-shine"/><path class="d6ed8ebnx wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:folder-code"} {...others} />);
}

export default Component;
