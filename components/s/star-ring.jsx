import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/a/a0gu4kena.css';
import '../../css/a/a4j_gcb4p.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="a0gu4kena"/><path class="a4j_gcb4p"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:star-ring"} {...others} />);
}

export default Component;
