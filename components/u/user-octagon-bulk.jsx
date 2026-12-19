import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/csw6d8ecx.css';
import '../../css/d/dtrvxwmis.css';
import '../../css/t/t2h36_btm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="csw6d8ecx"/><path class="dtrvxwmis"/><path class="t2h36_btm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-octagon-bulk"} {...others} />);
}

export default Component;
