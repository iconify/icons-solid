import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ou_r-w5tv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ou_r-w5tv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:thorchain-rune-outline"} {...others} />);
}

export default Component;
