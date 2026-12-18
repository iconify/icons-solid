import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jhr0to7mv.css';
import '../../css/b/bbv8q4wqg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jhr0to7mv"/><path class="bbv8q4wqg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:heart-pulse"} {...others} />);
}

export default Component;
