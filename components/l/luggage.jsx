import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/p/pog0yuliw.css';
import '../../css/r/re6vgk_kl.css';
import '../../css/d/d9pgbubbu.css';
import '../../css/r/rpnykebki.css';
import '../../css/l/lskufrbgk.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="pog0yuliw"/><path class="re6vgk_kl wm-shine"/><path class="d9pgbubbu wm-k"/><path class="rpnykebki wm-a"/><path class="lskufrbgk wm-deco"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:luggage"} {...others} />);
}

export default Component;
