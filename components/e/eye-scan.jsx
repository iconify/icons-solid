import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c2cn0qbai.css';
import '../../css/f/f2_i8ib2z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c2cn0qbai"/><path class="f2_i8ib2z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:eye-scan"} {...others} />);
}

export default Component;
