import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s9nmekbvz.css';
import '../../css/w/wosekoz_u.css';
import '../../css/n/nge5cfbll.css';
import '../../css/d/d41hp5-4y.css';
import '../../css/l/lmxp6ccka.css';
import '../../css/q/q1k0tfyja.css';
import '../../css/a/aodpwvyak.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="s9nmekbvz"><path class="wm-deco wosekoz_u"/><path class="nge5cfbll wm-deco"/><path class="d41hp5-4y wm-k"/><path class="lmxp6ccka wm-a"/><path class="q1k0tfyja wm-k"/><path class="aodpwvyak wm-a"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:arrow-right-left-blueprint"} {...others} />);
}

export default Component;
