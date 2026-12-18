import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/u3s4g7nnh.css';
import '../../css/l/lkqf6ybhy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="u3s4g7nnh"/><path class="lkqf6ybhy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:star-fall"} {...others} />);
}

export default Component;
