import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/v/vetmskbzl.css';
import '../../css/y/y8xh3pbrq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><circle class="vetmskbzl"/><path class="y8xh3pbrq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:running"} {...others} />);
}

export default Component;
