import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dkv48acbf.css';
import '../../css/v/v90invb_n.css';
import '../../css/i/i44cadcqi.css';
import '../../css/v/vmps9kjiu.css';
import '../../css/i/i5gutbbcy.css';
import '../../css/e/ezf4nibin.css';
import '../../css/e/er5cxvb3c.css';
import '../../css/u/utgasxh7l.css';
import '../../css/p/p7gfbac4w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dkv48acbf"><path class="v90invb_n"/><path class="i44cadcqi"/><path class="vmps9kjiu wm-shine"/><path class="i5gutbbcy wm-k"/><path class="ezf4nibin wm-a"/><path class="er5cxvb3c"/><path class="utgasxh7l"/><path class="p7gfbac4w wm-shine"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-kawaii:notebook"} {...others} />);
}

export default Component;
