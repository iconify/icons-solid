import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s2fuwfarf.css';
import '../../css/h/hjl8bzbsr.css';
import '../../css/e/e5k2rnxbh.css';
import '../../css/e/eigkn_6xy.css';
import '../../css/y/yz0zhscie.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s2fuwfarf wm-k"/><path class="hjl8bzbsr wm-k"/><path class="e5k2rnxbh wm-k"/><path class="eigkn_6xy wm-a"/><path class="wm-a yz0zhscie"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:avatar-monster-fluffy"} {...others} />);
}

export default Component;
