import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/ft5dv1b6b.css';
import '../../css/k/kzv5ybasg.css';
import '../../css/b/bqn-qlbiy.css';
import '../../css/u/ul96azuyq.css';

const viewBox = {"width":16,"height":16};
const content = `<g class="ft5dv1b6b"><path transform="translate(-.664 -.664)scale(1.083)" class="kzv5ybasg"/><path transform="translate(-.664 -.664)scale(1.083)" class="bqn-qlbiy"/><path transform="translate(-.664 -.664)scale(1.083)" class="ul96azuyq"/></g>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kubai-duotone:hospital-cross"} {...others} />);
}

export default Component;
