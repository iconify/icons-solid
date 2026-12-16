import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/d/dee64rl6u.css';
import '../../css/h/hdc01c0er.css';
import '../../css/y/y4twfebvz.css';
import '../../css/q/qc2vc9rsq.css';
import '../../css/e/e74njqb7k.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="dee64rl6u"/><path class="hdc01c0er"/><path class="wm-shine y4twfebvz"/><path class="qc2vc9rsq wm-k"/><path class="e74njqb7k wm-a"/><path class="e78k15v9f wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-user"} {...others} />);
}

export default Component;
