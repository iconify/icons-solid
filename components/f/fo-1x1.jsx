import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/erzf03bmv.css';
import '../../css/n/n4g7i2b9f.css';
import '../../css/q/qzb0iyxdc.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="erzf03bmv"/><path class="n4g7i2b9f"/><path class="qzb0iyxdc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:fo-1x1"} {...others} />);
}

export default Component;
