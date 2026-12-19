import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/a/a4tcqxmoo.css';
import '../../css/i/iosjdfbjc.css';
import '../../css/r/r_lgmcblp.css';
import '../../css/p/poli7pb9v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="a4tcqxmoo"/><path class="iosjdfbjc"/><path class="r_lgmcblp"/><path class="poli7pb9v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:directbox-default-2-bulk"} {...others} />);
}

export default Component;
