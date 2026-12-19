import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wte8a8-3m.css';
import '../../css/w/w408otbuv.css';
import '../../css/v/v5iryxbat.css';
import '../../css/h/h78l9yg7f.css';
import '../../css/q/q9b3n1ktm.css';
import '../../css/d/djul8m-pv.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wte8a8-3m"/><path class="w408otbuv"/><path class="v5iryxbat"/><path class="h78l9yg7f"/><path class="q9b3n1ktm"/><path class="djul8m-pv"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:document-forward-broken"} {...others} />);
}

export default Component;
