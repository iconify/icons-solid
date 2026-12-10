import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xufhq90hv.css';
import '../../css/q/qas88v6zl.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="xufhq90hv"/><path class="qas88v6zl"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:molcajete-dark"} {...others} />);
}

export default Component;
