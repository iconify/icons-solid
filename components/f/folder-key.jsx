import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/f/fdjtsmljk.css';
import '../../css/d/dzyqz85tn.css';
import '../../css/m/mv0ycsble.css';
import '../../css/r/r2xgx1gug.css';
import '../../css/x/xkv8c6b8n.css';
import '../../css/y/y8kqvg-cg.css';
import '../../css/p/p4z3j6bmt.css';
import '../../css/d/d6ed8ebnx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="fdjtsmljk wm-k"/><path class="dzyqz85tn wm-deco"/><path class="mv0ycsble wm-k"/><path class="r2xgx1gug wm-k"/><path class="wm-shadow xkv8c6b8n"/><path class="wm-shine y8kqvg-cg"/><path class="p4z3j6bmt wm-shine"/><path class="d6ed8ebnx wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-valentine:folder-key"} {...others} />);
}

export default Component;
