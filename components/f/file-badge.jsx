import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/l/ljq-eqbew.css';
import '../../css/m/m4c327bnl.css';
import '../../css/c/czbfsob0t.css';
import '../../css/q/qc2vc9rsq.css';
import '../../css/t/t13qiac6b.css';
import '../../css/e/e78k15v9f.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="ljq-eqbew"/><path class="m4c327bnl"/><path class="czbfsob0t wm-shine"/><path class="qc2vc9rsq wm-k"/><path class="t13qiac6b wm-a"/><path class="e78k15v9f wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:file-badge"} {...others} />);
}

export default Component;
