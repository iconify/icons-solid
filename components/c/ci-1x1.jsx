import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/j/j6nfb4bmx.css';
import '../../css/m/mqcgobmpb.css';
import '../../css/b/bwcyzdb2t.css';

const viewBox = {"width":512,"height":512};
const content = `<g class="d2kvgvbvc"><path class="j6nfb4bmx"/><path class="mqcgobmpb"/><path class="bwcyzdb2t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ci-1x1"} {...others} />);
}

export default Component;
