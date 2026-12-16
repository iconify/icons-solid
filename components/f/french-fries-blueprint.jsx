import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/n/nfq90doer.css';
import '../../css/t/t34i4nb7s.css';
import '../../css/r/rbzq4bjzv.css';
import '../../css/u/u_pqkcdwj.css';
import '../../css/k/kagmyjbfw.css';
import '../../css/m/mb589nbqb.css';
import '../../css/q/quvsof1id.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="nfq90doer wm-deco"/><path class="t34i4nb7s wm-deco"/><path class="rbzq4bjzv wm-deco"/><path class="u_pqkcdwj wm-k"/><path class="kagmyjbfw wm-a"/><path class="mb589nbqb wm-k"/><path class="quvsof1id wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:french-fries-blueprint"} {...others} />);
}

export default Component;
