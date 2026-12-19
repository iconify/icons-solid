import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/n/non9ywbjm.css';
import '../../css/g/gjh6i-brs.css';
import '../../css/c/c0bqt0w7b.css';
import '../../css/l/ld6c-rbol.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="non9ywbjm"/><path class="gjh6i-brs"/><path class="c0bqt0w7b"/><path class="ld6c-rbol"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:watch-outline"} {...others} />);
}

export default Component;
