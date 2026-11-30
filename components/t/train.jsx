import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xayo2bc5h.css';
import '../../css/f/f4fg31b1q.css';
import '../../css/u/uaehq5dzr.css';
import '../../css/u/ueqebm97s.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="cuyn6tgcc"><path class="xayo2bc5h"/><path class="f4fg31b1q"/><path class="uaehq5dzr"/><path class="ueqebm97s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:train"} {...others} />);
}

export default Component;
