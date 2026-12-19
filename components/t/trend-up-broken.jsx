import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/o/o-wij4pyx.css';
import '../../css/f/f4x0u7bdu.css';
import '../../css/p/p01fs-bhe.css';
import '../../css/z/zgnc8vwkq.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="o-wij4pyx"/><path class="f4x0u7bdu"/><path class="p01fs-bhe"/><path class="zgnc8vwkq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:trend-up-broken"} {...others} />);
}

export default Component;
