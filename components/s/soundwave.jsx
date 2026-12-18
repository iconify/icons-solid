import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jvfu_d8_b.css';
import '../../css/b/b9lyobc7i.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jvfu_d8_b"/><path class="b9lyobc7i"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:soundwave"} {...others} />);
}

export default Component;
