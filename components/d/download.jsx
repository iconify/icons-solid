import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/ucl0xbbjf.css';
import '../../css/e/ebfhc3bac.css';
import '../../css/h/hodyelmpx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ucl0xbbjf"/><path class="ebfhc3bac"/><path class="hodyelmpx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:download"} {...others} />);
}

export default Component;
