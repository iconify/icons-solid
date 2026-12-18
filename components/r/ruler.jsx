import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/j/jztldqbcs.css';
import '../../css/x/xw3zjbcnk.css';
import '../../css/k/kna5u_b5o.css';
import '../../css/k/kpb67hbwj.css';
import '../../css/w/w2gru2mfi.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="jztldqbcs"/><path class="xw3zjbcnk"/><path class="kna5u_b5o"/><path class="kpb67hbwj"/><path class="w2gru2mfi"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:ruler"} {...others} />);
}

export default Component;
