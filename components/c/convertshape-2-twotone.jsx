import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n4kvwgnll.css';
import '../../css/d/dmnwtybho.css';
import '../../css/j/jkpt-f00q.css';
import '../../css/p/p28uvoboj.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n4kvwgnll"/><path class="dmnwtybho"/><path class="jkpt-f00q"/><path class="p28uvoboj"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:convertshape-2-twotone"} {...others} />);
}

export default Component;
