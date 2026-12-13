import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jzre11bxz.css';
import '../../css/r/r-uujmb0k.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="jzre11bxz"/><path class="r-uujmb0k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:svg"} {...others} />);
}

export default Component;
