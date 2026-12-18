import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/z6httfbqu.css';
import '../../css/r/reu_a3bdq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="z6httfbqu"/><path class="reu_a3bdq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:user-crown"} {...others} />);
}

export default Component;
