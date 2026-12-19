import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/z/zcozpl5td.css';
import '../../css/k/kdb4z6b9l.css';
import '../../css/t/tpwp8ag3k.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="zcozpl5td"/><path class="kdb4z6b9l"/><path class="tpwp8ag3k"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:layer-broken"} {...others} />);
}

export default Component;
