import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/m/mo2kmkb0l.css';
import '../../css/p/p5lsv9_3h.css';
import '../../css/h/holu1ygez.css';
import '../../css/a/apjjqqquy.css';
import '../../css/y/yw2wdncae.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="mo2kmkb0l"/><path class="p5lsv9_3h"/><path class="holu1ygez"/><path class="apjjqqquy"/><path class="yw2wdncae"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:card-pos-broken"} {...others} />);
}

export default Component;
