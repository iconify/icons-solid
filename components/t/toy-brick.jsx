import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qcxqd0b4f.css';
import '../../css/w/w9t00eb4d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="qcxqd0b4f"/><path class="w9t00eb4d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:toy-brick"} {...others} />);
}

export default Component;
