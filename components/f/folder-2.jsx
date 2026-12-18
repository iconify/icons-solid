import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/iejumf4qc.css';
import '../../css/d/dp60izbcc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="iejumf4qc"/><path class="dp60izbcc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:folder-2"} {...others} />);
}

export default Component;
