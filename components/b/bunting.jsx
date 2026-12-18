import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uzgunhu3t.css';
import '../../css/q/qfj5xxbgd.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uzgunhu3t"/><path class="qfj5xxbgd"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:bunting"} {...others} />);
}

export default Component;
