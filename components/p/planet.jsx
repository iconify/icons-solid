import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/d5__n8b-q.css';
import '../../css/h/hczf3pblx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="d5__n8b-q"/><path class="hczf3pblx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:planet"} {...others} />);
}

export default Component;
