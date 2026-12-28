import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/erzf03bmv.css';
import '../../css/p/pk0d39btw.css';
import '../../css/y/yzh0nbbhl.css';
import '../../css/g/gbm1n7gmv.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="erzf03bmv"/><path class="pk0d39btw"/><path class="yzh0nbbhl"/><path class="gbm1n7gmv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cl-1x1"} {...others} />);
}

export default Component;
