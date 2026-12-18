import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/l/l8np9ublx.css';
import '../../css/q/qe6w17b6g.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="l8np9ublx"/><path class="qe6w17b6g"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"nodo:rotate-ccw"} {...others} />);
}

export default Component;
