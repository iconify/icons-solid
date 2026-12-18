import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/nj7bx8bwo.css';
import '../../css/l/lee2lvbjg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="nj7bx8bwo"/><path class="lee2lvbjg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:whisk"} {...others} />);
}

export default Component;
