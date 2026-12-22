import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/acczxgbzk.css';
import '../../css/x/xl-s5zbbt.css';
import '../../css/r/rrcr4qbsm.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="acczxgbzk"/><path class="xl-s5zbbt"/><path class="rrcr4qbsm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:rook-wordmark"} {...others} />);
}

export default Component;
