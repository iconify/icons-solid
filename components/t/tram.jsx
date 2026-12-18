import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jcx6hbb0z.css';
import '../../css/c/cmmcj8bon.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jcx6hbb0z"/><path class="cmmcj8bon"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:tram"} {...others} />);
}

export default Component;
