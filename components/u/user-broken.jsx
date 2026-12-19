import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/f/faq01y-jw.css';
import '../../css/a/a_fps09uy.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="faq01y-jw"/><path class="a_fps09uy"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:user-broken"} {...others} />);
}

export default Component;
