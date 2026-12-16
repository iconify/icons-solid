import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tczw_hbsg.css';
import '../../css/j/jfcl9ccvt.css';
import '../../css/a/a1tgkx6ya.css';
import '../../css/x/xu645zjhs.css';
import '../../css/s/s7p-e_bxv.css';
import '../../css/j/johjhxbpo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="tczw_hbsg"><path class="jfcl9ccvt wm-k"/><path class="a1tgkx6ya wm-a"/><path class="wm-shadow xu645zjhs"/><path class="s7p-e_bxv wm-a"/><path class="johjhxbpo wm-k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:baggage-claim-engrave"} {...others} />);
}

export default Component;
