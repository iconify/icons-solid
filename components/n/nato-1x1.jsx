import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fs_wa9tld.css';
import '../../css/l/lun81e-uv.css';
import '../../css/f/fxzz04bfq.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="fs_wa9tld"/><path class="lun81e-uv"/><path class="fxzz04bfq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:nato-1x1"} {...others} />);
}

export default Component;
