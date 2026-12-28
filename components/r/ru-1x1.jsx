import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/erzf03bmv.css';
import '../../css/y/y2niymbst.css';
import '../../css/i/iiw_n9bdd.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="erzf03bmv"/><path class="y2niymbst"/><path class="iiw_n9bdd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:ru-1x1"} {...others} />);
}

export default Component;
