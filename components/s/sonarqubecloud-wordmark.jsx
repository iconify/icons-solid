import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/qouod8sci.css';
import '../../css/d/dzqnntd5n.css';
import '../../css/m/mrdp7zg3t.css';
import '../../css/w/w5deh43hm.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="qouod8sci"/><path class="dzqnntd5n"/><path class="mrdp7zg3t"/><path class="w5deh43hm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:sonarqubecloud-wordmark"} {...others} />);
}

export default Component;
