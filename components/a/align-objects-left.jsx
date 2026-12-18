import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uexyv2b-p.css';
import '../../css/z/znj5buq1y.css';
import '../../css/b/b5nr-od8w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uexyv2b-p"/><path class="znj5buq1y"/><path class="b5nr-od8w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:align-objects-left"} {...others} />);
}

export default Component;
