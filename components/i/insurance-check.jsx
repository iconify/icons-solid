import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/r/roy46192b.css';
import '../../css/d/d8j4ycgep.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="roy46192b"/><path class="d8j4ycgep"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:insurance-check"} {...others} />);
}

export default Component;
