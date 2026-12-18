import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jmxurkbmw.css';
import '../../css/t/tssd8hy9b.css';
import '../../css/q/qxbjh0bgh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><rect class="jmxurkbmw"/><circle class="tssd8hy9b"/><path class="qxbjh0bgh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:instant-camera"} {...others} />);
}

export default Component;
