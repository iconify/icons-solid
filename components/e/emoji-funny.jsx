import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/fdzvisbjl.css';
import '../../css/p/p7u4lfbdg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="fdzvisbjl"/><path class="p7u4lfbdg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:emoji-funny"} {...others} />);
}

export default Component;
