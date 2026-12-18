import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qzt2beb-z.css';
import '../../css/q/qdj0yfbgl.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qzt2beb-z"/><path class="qdj0yfbgl"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:refresh-left"} {...others} />);
}

export default Component;
