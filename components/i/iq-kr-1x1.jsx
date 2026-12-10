import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/erzf03bmv.css';
import '../../css/s/s-14y9bsj.css';
import '../../css/v/vxfh4e_4f.css';
import '../../css/r/rfcoz2dtc.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="erzf03bmv"/><path class="s-14y9bsj"/><path class="vxfh4e_4f"/><path class="rfcoz2dtc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:iq-kr-1x1"} {...others} />);
}

export default Component;
