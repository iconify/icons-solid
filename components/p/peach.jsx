import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/w/w3k_od9ax.css';
import '../../css/j/jqkgqzygg.css';
import '../../css/q/q3czr0bog.css';
import '../../css/b/bm33yvb6p.css';
import '../../css/o/omd211b0n.css';
import '../../css/a/aquo6wbrs.css';
import '../../css/v/vprqxmbtv.css';
import '../../css/a/atm-5x1uk.css';
import '../../css/m/mk9mqw-ia.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="w3k_od9ax wm-k"/><path class="jqkgqzygg wm-k"/><path class="q3czr0bog wm-k"/><path class="bm33yvb6p wm-shine"/><path class="omd211b0n wm-a"/><path class="aquo6wbrs wm-a"/><path class="vprqxmbtv wm-a"/><path class="atm-5x1uk wm-shine"/><path class="mk9mqw-ia wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-anime:peach"} {...others} />);
}

export default Component;
