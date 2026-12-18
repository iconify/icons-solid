import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/doszr6bdr.css';
import '../../css/i/iejumf4qc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="doszr6bdr"/><path class="iejumf4qc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:folder-minus"} {...others} />);
}

export default Component;
