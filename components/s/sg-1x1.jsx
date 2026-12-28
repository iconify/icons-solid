import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/erzf03bmv.css';
import '../../css/j/jnjlxzj0j.css';
import '../../css/y/ymjozhfxa.css';
import '../../css/w/wlat74v8m.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="erzf03bmv"/><path class="jnjlxzj0j"/><path class="ymjozhfxa"/><path class="wlat74v8m"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:sg-1x1"} {...others} />);
}

export default Component;
