import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/c/c8xre5z-v.css';
import '../../css/s/swu8bx9ch.css';
import '../../css/k/kwsaryeui.css';
import '../../css/e/ea33cac9m.css';
import '../../css/g/g2o8vzk8z.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="c8xre5z-v"/><path class="swu8bx9ch"/><path class="kwsaryeui"/><path class="ea33cac9m"/><path class="g2o8vzk8z"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:home-wifi-broken"} {...others} />);
}

export default Component;
