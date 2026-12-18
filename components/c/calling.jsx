import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zomr9fofl.css';
import '../../css/g/g69x6hbsc.css';
import '../../css/q/qv1awpb-q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zomr9fofl"/><path class="g69x6hbsc"/><path class="qv1awpb-q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:calling"} {...others} />);
}

export default Component;
