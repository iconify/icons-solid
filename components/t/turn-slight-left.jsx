import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l7jz30byf.css';
import '../../css/d/d6b09nbzo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l7jz30byf"/><path class="d6b09nbzo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:turn-slight-left"} {...others} />);
}

export default Component;
