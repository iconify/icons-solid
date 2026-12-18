import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wa8v2iexg.css';
import '../../css/c/cxm6z1b-s.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wa8v2iexg"/><path class="cxm6z1b-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:folder-open"} {...others} />);
}

export default Component;
