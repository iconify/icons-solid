import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pg951xntp.css';
import '../../css/u/uzir_jbad.css';
import '../../css/l/lr1ttdeml.css';
import '../../css/l/l1_uzqoni.css';
import '../../css/r/rh9qoibkn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="pg951xntp"/><path class="uzir_jbad wm-shine"/><path class="lr1ttdeml wm-k"/><path class="l1_uzqoni wm-a"/><path class="rh9qoibkn wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:motorcycle"} {...others} />);
}

export default Component;
