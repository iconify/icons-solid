import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pg1jqrbja.css';
import '../../css/i/iq00-pb-b.css';
import '../../css/g/gb1uyabqo.css';
import '../../css/b/buv_e2bwc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="pg1jqrbja"/><path class="iq00-pb-b"/><path class="gb1uyabqo"/><path class="buv_e2bwc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:radio-tower"} {...others} />);
}

export default Component;
