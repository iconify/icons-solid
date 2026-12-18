import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/gy28wzbkg.css';
import '../../css/s/sq6sudg1m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="gy28wzbkg"/><path class="sq6sudg1m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:closed-captions"} {...others} />);
}

export default Component;
