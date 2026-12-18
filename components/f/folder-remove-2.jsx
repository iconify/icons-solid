import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/umzeb1b-s.css';
import '../../css/i/i2zjz-hmw.css';
import '../../css/i/iejumf4qc.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="umzeb1b-s"/><path class="i2zjz-hmw"/><path class="iejumf4qc"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:folder-remove-2"} {...others} />);
}

export default Component;
