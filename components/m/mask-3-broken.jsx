import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/ggens-bsq.css';
import '../../css/l/l-fj6k0dp.css';
import '../../css/m/mzkczby5j.css';
import '../../css/c/c1rwxzx9d.css';
import '../../css/u/uhylgybmb.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ggens-bsq"/><path class="l-fj6k0dp"/><path class="mzkczby5j"/><path class="c1rwxzx9d"/><path class="uhylgybmb"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:mask-3-broken"} {...others} />);
}

export default Component;
