import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/ww00w8bjv.css';
import '../../css/h/hxlym-b1r.css';
import '../../css/n/nr1mon8xt.css';
import '../../css/s/sxs-rfblv.css';
import '../../css/d/dcgxhgb9u.css';
import '../../css/s/sy1_of8hx.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="dt0cm9dhy"><path class="ww00w8bjv"/><path class="hxlym-b1r"/><path class="nr1mon8xt"/><path class="sxs-rfblv"/><path class="dcgxhgb9u"/><path class="sy1_of8hx"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:nut-off-duotone"} {...others} />);
}

export default Component;
