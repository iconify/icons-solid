import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jzug4_b7i.css';
import '../../css/m/mvnzfm55i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jzug4_b7i"/><path class="mvnzfm55i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cloud-sun"} {...others} />);
}

export default Component;
