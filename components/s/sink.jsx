import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/x_85i2r7a.css';
import '../../css/u/us3rbk39v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="x_85i2r7a"/><line x1="3" x2="21" y1="10.5" y2="10.5"/><path class="us3rbk39v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:sink"} {...others} />);
}

export default Component;
