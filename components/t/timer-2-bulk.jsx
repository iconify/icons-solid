import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cv_5gikkt.css';
import '../../css/h/hlu85ipeu.css';
import '../../css/q/qyntkabje.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="cv_5gikkt"/><path class="hlu85ipeu"/><path class="qyntkabje"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:timer-2-bulk"} {...others} />);
}

export default Component;
