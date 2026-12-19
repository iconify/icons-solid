import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xvm-3ccxy.css';
import '../../css/r/rbn6kkbvm.css';
import '../../css/i/i6mu0490h.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xvm-3ccxy"/><path class="rbn6kkbvm"/><path class="i6mu0490h"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sms-edit-bulk"} {...others} />);
}

export default Component;
