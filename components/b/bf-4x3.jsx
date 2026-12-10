import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d2kvgvbvc.css';
import '../../css/w/woqywqnts.css';
import '../../css/h/hufqrebpe.css';
import '../../css/d/dfqtc1n2r.css';

const viewBox = {"width":640,"height":480};
const content = `<g class="d2kvgvbvc"><path class="woqywqnts"/><path class="hufqrebpe"/><path class="dfqtc1n2r"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:bf-4x3"} {...others} />);
}

export default Component;
