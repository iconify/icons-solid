import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/k/k26e5j8dd.css';
import '../../css/q/q126d4brj.css';
import '../../css/q/q5nparb4o.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="k26e5j8dd"/><path class="q126d4brj"/><path class="q5nparb4o"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:align-center"} {...others} />);
}

export default Component;
