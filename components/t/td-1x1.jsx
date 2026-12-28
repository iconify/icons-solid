import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/q/qwcv7by-p.css';
import '../../css/y/ybfkpfoal.css';
import '../../css/z/zequ1ybzk.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="d2kvgvbvc"><path class="qwcv7by-p"/><path class="ybfkpfoal"/><path class="zequ1ybzk"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:td-1x1"} {...others} />);
}

export default Component;
