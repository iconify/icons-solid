import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/t/tk4h36tad.css';
import '../../css/p/pbttw0y_d.css';
import '../../css/y/ynlhcrf0k.css';
import '../../css/a/a7hpe1byj.css';
import '../../css/f/ftae9kbgg.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="tk4h36tad"/><path class="pbttw0y_d"/><path class="ynlhcrf0k"/><path class="a7hpe1byj"/><path class="ftae9kbgg"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:backward-15-seconds-broken"} {...others} />);
}

export default Component;
