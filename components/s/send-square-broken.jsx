import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/u/uwx98z57t.css';
import '../../css/n/nr18sjb3e.css';
import '../../css/y/y0v4bnboz.css';
import '../../css/p/pjw5klbkg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="uwx98z57t"/><path class="nr18sjb3e"/><path class="y0v4bnboz"/><path class="pjw5klbkg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:send-square-broken"} {...others} />);
}

export default Component;
