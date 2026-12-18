import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c8ug_undg.css';
import '../../css/b/b5bn7v-9g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c8ug_undg"/><path class="b5bn7v-9g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:close"} {...others} />);
}

export default Component;
