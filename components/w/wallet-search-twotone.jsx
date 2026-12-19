import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/q244lhbwg.css';
import '../../css/e/eyf-4tb9x.css';
import '../../css/r/r-7vfe2by.css';
import '../../css/t/t-xn3wj9u.css';
import '../../css/y/yubxtab2m.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="q244lhbwg"/><path class="eyf-4tb9x"/><path class="r-7vfe2by"/><path class="t-xn3wj9u"/><path class="yubxtab2m"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:wallet-search-twotone"} {...others} />);
}

export default Component;
