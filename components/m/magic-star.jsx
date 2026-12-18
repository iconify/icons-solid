import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bcrbxba9z.css';
import '../../css/j/j7heknrsl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bcrbxba9z"/><path class="j7heknrsl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:magic-star"} {...others} />);
}

export default Component;
