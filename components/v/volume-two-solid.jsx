import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/q/q7f2s_bfv.css';
import '../../css/z/z_-rt32ak.css';
import '../../css/i/i59y_8zxr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="q7f2s_bfv"/><path class="z_-rt32ak"/><path class="i59y_8zxr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:volume-two-solid"} {...others} />);
}

export default Component;
