import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/s4-_hs-oq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="s4-_hs-oq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:camera-plus-solid"} {...others} />);
}

export default Component;
