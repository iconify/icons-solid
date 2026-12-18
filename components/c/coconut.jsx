import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/s/sgsg_9jzs.css';
import '../../css/s/sdyi9nbaa.css';
import '../../css/q/qwwuorb1t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="sgsg_9jzs"/><path class="sdyi9nbaa"/><path class="qwwuorb1t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:coconut"} {...others} />);
}

export default Component;
