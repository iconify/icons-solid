import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/a/a38ii-b7l.css';
import '../../css/d/d2z6mnbdc.css';
import '../../css/q/qc2vc9rsq.css';
import '../../css/f/f2gs3ehff.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="a38ii-b7l"/><path class="d2z6mnbdc wm-shine"/><path class="qc2vc9rsq wm-k"/><path class="f2gs3ehff wm-a"/><path class="e78k15v9f wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-signature"} {...others} />);
}

export default Component;
