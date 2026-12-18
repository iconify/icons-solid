import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c2pqo7bzq.css';
import '../../css/p/pkti_ybah.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="c2pqo7bzq"/><path class="pkti_ybah"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:spatial-audio"} {...others} />);
}

export default Component;
