import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xqi2kobzr.css';
import '../../css/h/hdoi367pt.css';
import '../../css/i/id_7cyl2u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="xqi2kobzr"/><path class="hdoi367pt"/><path class="id_7cyl2u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:sidebar-left-bulk"} {...others} />);
}

export default Component;
