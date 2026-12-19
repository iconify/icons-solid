import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/m/mooopbclp.css';
import '../../css/i/iar8hdcel.css';
import '../../css/w/wysr42b8y.css';
import '../../css/z/zfhvl7bwy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="mooopbclp"/><path class="iar8hdcel"/><path class="wysr42b8y"/><path class="zfhvl7bwy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hourglass-bulk"} {...others} />);
}

export default Component;
