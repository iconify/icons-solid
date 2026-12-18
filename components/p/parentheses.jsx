import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/y/y25f-ac7y.css';
import '../../css/b/b1qc8upqb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="y25f-ac7y"/><path class="b1qc8upqb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:parentheses"} {...others} />);
}

export default Component;
