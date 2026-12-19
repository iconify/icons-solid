import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/d/dy00uewwo.css';
import '../../css/c/ce4bk-czf.css';
import '../../css/i/i2tevbbee.css';
import '../../css/d/dl4fvezgy.css';
import '../../css/y/y89skv-el.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="dy00uewwo"/><path class="ce4bk-czf"/><path class="i2tevbbee"/><path class="dl4fvezgy"/><path class="y89skv-el"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:messages-4-broken"} {...others} />);
}

export default Component;
