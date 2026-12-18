import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/r6_ja7bix.css';
import '../../css/f/fnf0edcfb.css';
import '../../css/v/v96uyobgp.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="r6_ja7bix"/><path class="fnf0edcfb"/><path class="v96uyobgp"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:three-dots-menu-horizontal"} {...others} />);
}

export default Component;
