import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/h/h7bwgltxm.css';
import '../../css/r/r4ka4wblm.css';
import '../../css/s/s8rfwpbau.css';
import '../../css/k/krtzt1liu.css';
import '../../css/m/mjgpoebvm.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="h7bwgltxm"/><path class="r4ka4wblm"/><path class="s8rfwpbau"/><path class="krtzt1liu"/><path class="mjgpoebvm"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:warehouse"} {...others} />);
}

export default Component;
