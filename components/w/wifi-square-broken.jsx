import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/w_l7qlrwh.css';
import '../../css/n/nyqlbs27s.css';
import '../../css/g/g685xl_fa.css';
import '../../css/u/uwx98z57t.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="w_l7qlrwh"/><path class="nyqlbs27s"/><path class="g685xl_fa"/><path class="uwx98z57t"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wifi-square-broken"} {...others} />);
}

export default Component;
