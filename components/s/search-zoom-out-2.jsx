import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/hrgjjjcsx.css';
import '../../css/s/sch-0lb-w.css';
import '../../css/g/gj5j6cbpo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="hrgjjjcsx"/><path class="sch-0lb-w"/><path class="gj5j6cbpo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:search-zoom-out-2"} {...others} />);
}

export default Component;
