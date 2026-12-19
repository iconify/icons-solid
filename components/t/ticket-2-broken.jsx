import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/x/xj_rm1i2c.css';
import '../../css/u/u-swucced.css';
import '../../css/c/cglpky5rh.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="xj_rm1i2c"/><path class="u-swucced"/><path class="cglpky5rh"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:ticket-2-broken"} {...others} />);
}

export default Component;
