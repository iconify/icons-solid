import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/catwbrjoh.css';
import '../../css/z/zbivife-a.css';
import '../../css/r/rbn6kkbvm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="catwbrjoh"/><path class="zbivife-a"/><path class="rbn6kkbvm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-tracking-bulk"} {...others} />);
}

export default Component;
