import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/r/rf7gtyasi.css';
import '../../css/l/lnpx1_56e.css';
import '../../css/y/ypj397afe.css';
import '../../css/i/iribqlbjx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="rf7gtyasi"/><path class="lnpx1_56e"/><path class="ypj397afe"/><path class="iribqlbjx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:mail-question-mark"} {...others} />);
}

export default Component;
