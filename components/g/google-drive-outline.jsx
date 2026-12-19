import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o7mf6hbjf.css';
import '../../css/i/i8r-uqgcj.css';
import '../../css/d/dleqfr78o.css';
import '../../css/m/mipf8dtun.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="o7mf6hbjf"/><path class="i8r-uqgcj"/><path class="dleqfr78o"/><path class="mipf8dtun"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:google-drive-outline"} {...others} />);
}

export default Component;
