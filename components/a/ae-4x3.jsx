import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l7p60cbeu.css';
import '../../css/v/v18c9fbau.css';
import '../../css/r/r38kscbse.css';
import '../../css/w/wpk2fcbwj.css';

const viewBox = {"width":640,"height":480};
const content = `<path class="l7p60cbeu"/><path class="v18c9fbau"/><path class="r38kscbse"/><path class="wpk2fcbwj"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ae-4x3"} {...others} />);
}

export default Component;
