import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dj___tmus.css';
import '../../css/n/ned6msb8z.css';
import '../../css/p/pkqhx0brz.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dj___tmus"/><path class="ned6msb8z"/><path class="pkqhx0brz"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:cloud-storage"} {...others} />);
}

export default Component;
