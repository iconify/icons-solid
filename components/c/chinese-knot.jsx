import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s0z2s_gib.css';
import '../../css/b/bhudab6od.css';
import '../../css/s/sg4selbes.css';
import '../../css/q/qa__89b5h.css';
import '../../css/t/t2wcmcb_r.css';
import '../../css/s/s_nvuqbyt.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s0z2s_gib wm-k"/><path class="bhudab6od wm-k"/><path class="sg4selbes wm-k"/><path class="qa__89b5h wm-a"/><path class="t2wcmcb_r wm-a"/><path class="s_nvuqbyt wm-a"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:chinese-knot"} {...others} />);
}

export default Component;
