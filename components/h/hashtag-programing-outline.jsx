import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/d13kgeb8j.css';
import '../../css/t/tc8yy4hyd.css';
import '../../css/i/iowij6wix.css';
import '../../css/z/zd29bh-tn.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="d13kgeb8j"/><path class="tc8yy4hyd"/><path class="iowij6wix"/><path class="zd29bh-tn"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:hashtag-programing-outline"} {...others} />);
}

export default Component;
