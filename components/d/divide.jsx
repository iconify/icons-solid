import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/e/e_jvt6jrv.css';
import '../../css/t/ti0w-zbiv.css';
import '../../css/i/ijvcdjwpv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="e_jvt6jrv"/><path class="ti0w-zbiv"/><path class="ijvcdjwpv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:divide"} {...others} />);
}

export default Component;
