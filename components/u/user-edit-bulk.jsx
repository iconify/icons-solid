import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/z09_jkr6y.css';
import '../../css/r/roeckn8rd.css';
import '../../css/a/ad5454b0r.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="z09_jkr6y"/><path class="roeckn8rd"/><path class="ad5454b0r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-edit-bulk"} {...others} />);
}

export default Component;
