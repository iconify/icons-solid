import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/u4xp8bcrg.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="u4xp8bcrg"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:recoil"} {...others} />);
}

export default Component;
