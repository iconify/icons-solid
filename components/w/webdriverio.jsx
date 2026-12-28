import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ekwp50hpp.css';
import '../../css/q/quy2pqb3y.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="ekwp50hpp"/><path class="quy2pqb3y"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:webdriverio"} {...others} />);
}

export default Component;
