import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r-gpb0b8e.css';
import '../../css/h/hr-c0fbim.css';
import '../../css/a/ax34zlq4r.css';
import '../../css/a/ai6gnmb9i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="cuyn6tgcc"><path class="r-gpb0b8e"/><path class="hr-c0fbim"/><path class="ax34zlq4r"/><path class="ai6gnmb9i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:discount-shape-bulk"} {...others} />);
}

export default Component;
