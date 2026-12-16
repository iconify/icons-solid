import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/c/c564rybpz.css';
import '../../css/f/fgg7znayd.css';
import '../../css/u/urv5honcz.css';
import '../../css/p/p8xpx7fjf.css';
import '../../css/w/w99v7tbkr.css';
import '../../css/t/t_qw_f2au.css';
import '../../css/b/bf3yjg6my.css';
import '../../css/i/ixak9lb9g.css';
import '../../css/l/lazs9abpt.css';
import '../../css/a/a4cxeud3c.css';
import '../../css/c/cm-9681ed.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="c564rybpz wm-shadow"/><path class="fgg7znayd wm-shadow"/><path class="urv5honcz"/><path class="p8xpx7fjf"/><path class="w99v7tbkr"/><path class="t_qw_f2au"/><path class="bf3yjg6my wm-shine"/><path class="ixak9lb9g wm-shine"/><path class="lazs9abpt"/><path class="a4cxeud3c"/><path class="cm-9681ed"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-skeuo:message-square-quote"} {...others} />);
}

export default Component;
