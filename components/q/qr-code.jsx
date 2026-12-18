import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/jmyo2obeb.css';
import '../../css/b/boev9acsg.css';
import '../../css/b/bdfwng4zn.css';
import '../../css/l/lg2qxsb_j.css';
import '../../css/t/t3ac__wkv.css';
import '../../css/x/xmj1timpf.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="ft5dv1b6b"><path class="jmyo2obeb"/><path class="boev9acsg"/><path class="bdfwng4zn"/><path class="lg2qxsb_j"/><path class="t3ac__wkv"/><path class="xmj1timpf"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-line:qr-code"} {...others} />);
}

export default Component;
