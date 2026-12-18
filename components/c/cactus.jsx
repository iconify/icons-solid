import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dh-05sbow.css';
import '../../css/t/t-54cxjac.css';
import '../../css/h/hnyr9gb-y.css';
import '../../css/d/dlcsohb0q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dh-05sbow"/><path class="t-54cxjac"/><path class="hnyr9gb-y"/><path class="dlcsohb0q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cactus"} {...others} />);
}

export default Component;
