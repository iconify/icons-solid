import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sv7ay2bxn.css';
import '../../css/b/b72zdvbei.css';
import '../../css/a/ahl9_gy4g.css';
import '../../css/o/o0ycoh53b.css';
import '../../css/o/o_0kqbcmy.css';
import '../../css/v/vvx5zcbvx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="sv7ay2bxn"><path class="b72zdvbei wm-shadow"/><path class="ahl9_gy4g wm-shadow"/><path class="o0ycoh53b"/><path class="o_0kqbcmy"/><path class="vvx5zcbvx wm-s"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-brutal:umbrella-off"} {...others} />);
}

export default Component;
