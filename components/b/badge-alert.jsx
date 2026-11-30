import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/t/tr961_gcx.css';
import '../../css/g/g_bv09j_a.css';
import '../../css/n/n8bl5rbmg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="tr961_gcx"/><path class="g_bv09j_a"/><path class="n8bl5rbmg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:badge-alert"} {...others} />);
}

export default Component;
