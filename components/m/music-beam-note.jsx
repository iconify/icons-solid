import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/ty_n2rkwm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ty_n2rkwm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:music-beam-note"} {...others} />);
}

export default Component;
