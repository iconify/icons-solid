import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/j/j98mfqbwo.css';
import '../../css/b/bu-4kcbdr.css';
import '../../css/g/gqlvb5bzp.css';

const viewBox = {"width":24,"height":24};
const content = `<g class="hntgybcog"><path class="qkllh3m2d"/><path class="j98mfqbwo"/><path class="bu-4kcbdr"/><path class="gqlvb5bzp"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:emoji-happy-twotone"} {...others} />);
}

export default Component;
