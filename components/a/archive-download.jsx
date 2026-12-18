import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/e/ek7gzfbkj.css';
import '../../css/x/x69rztbns.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="ek7gzfbkj"/><path class="x69rztbns"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:archive-download"} {...others} />);
}

export default Component;
