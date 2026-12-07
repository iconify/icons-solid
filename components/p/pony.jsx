import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/wqvv5acwm.css';
import '../../css/c/cfdifqbqw.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="wqvv5acwm"/><path class="cfdifqbqw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:pony"} {...others} />);
}

export default Component;
