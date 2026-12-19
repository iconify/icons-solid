import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/w/wced9ebpw.css';
import '../../css/l/l4gzgmrup.css';
import '../../css/i/i59403bmj.css';
import '../../css/z/zpqr2acos.css';
import '../../css/j/j-66-6b7w.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="wced9ebpw"/><path class="l4gzgmrup"/><path class="i59403bmj"/><path class="zpqr2acos"/><path class="j-66-6b7w"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:weight-essetional-broken"} {...others} />);
}

export default Component;
