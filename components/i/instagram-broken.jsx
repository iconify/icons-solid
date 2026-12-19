import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/b/bns2rl3-g.css';
import '../../css/a/a9n-t_b2w.css';
import '../../css/i/i_twe4bxo.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="bns2rl3-g"/><path class="a9n-t_b2w"/><path class="i_twe4bxo"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:instagram-broken"} {...others} />);
}

export default Component;
