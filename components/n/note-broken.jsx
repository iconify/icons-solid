import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/n/n_-gqvbpg.css';
import '../../css/r/ry34b0v8g.css';
import '../../css/a/a8wk8_btb.css';
import '../../css/n/n4fpe_2_v.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="n_-gqvbpg"/><path class="ry34b0v8g"/><path class="a8wk8_btb"/><path class="n4fpe_2_v"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:note-broken"} {...others} />);
}

export default Component;
