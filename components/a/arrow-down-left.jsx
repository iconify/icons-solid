import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/i1yjm6b3w.css';
import '../../css/g/g2q7mvbfe.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="i1yjm6b3w"/><path class="g2q7mvbfe"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:arrow-down-left"} {...others} />);
}

export default Component;
