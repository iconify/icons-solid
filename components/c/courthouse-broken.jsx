import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n_cyjh5hd.css';
import '../../css/f/f-gkwqbhf.css';
import '../../css/x/x6qq2eboo.css';
import '../../css/w/wnapu8qtb.css';
import '../../css/q/q5xq8obmy.css';
import '../../css/v/vqfydetnm.css';
import '../../css/y/yjoseyiwc.css';
import '../../css/d/dc0hfx6zb.css';
import '../../css/s/so_gjbc8q.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="n_cyjh5hd"><path class="f-gkwqbhf"/><path class="x6qq2eboo"/><path class="wnapu8qtb"/><path class="q5xq8obmy"/><path class="vqfydetnm"/><path class="yjoseyiwc"/><path class="dc0hfx6zb"/><path class="so_gjbc8q"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:courthouse-broken"} {...others} />);
}

export default Component;
