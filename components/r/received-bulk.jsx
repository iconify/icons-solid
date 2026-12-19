import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z_6n1gbbr.css';
import '../../css/y/yrb0e4b-m.css';
import '../../css/x/x4edmvb7u.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z_6n1gbbr"/><path class="yrb0e4b-m"/><path class="x4edmvb7u"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:received-bulk"} {...others} />);
}

export default Component;
