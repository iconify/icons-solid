import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/p/phpjxacvm.css';
import '../../css/y/yt70zc7ng.css';
import '../../css/x/x61dk4b1s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="phpjxacvm"/><path class="yt70zc7ng"/><path class="x61dk4b1s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:book-saved-outline"} {...others} />);
}

export default Component;
