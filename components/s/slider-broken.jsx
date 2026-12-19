import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/i/ieh9_sbrp.css';
import '../../css/z/z9xy-ccne.css';
import '../../css/b/bu23znbcw.css';
import '../../css/y/yuphebb4n.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ieh9_sbrp"/><path class="z9xy-ccne"/><path class="bu23znbcw"/><path class="yuphebb4n"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:slider-broken"} {...others} />);
}

export default Component;
