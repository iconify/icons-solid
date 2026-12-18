import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/p/pxtw3cbwh.css';
import '../../css/n/na0jo_pto.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="pxtw3cbwh"/><path class="na0jo_pto"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:text-selection"} {...others} />);
}

export default Component;
