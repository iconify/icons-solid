import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/g/ghtrr0ben.css';
import '../../css/q/qq_tucyyr.css';
import '../../css/u/u-6l_2b2d.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="ghtrr0ben"/><path class="qq_tucyyr"/><path class="u-6l_2b2d"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:previous-broken"} {...others} />);
}

export default Component;
