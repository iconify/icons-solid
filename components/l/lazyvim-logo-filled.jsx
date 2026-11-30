import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/w1kozkbcy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="w1kozkbcy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"kineticons:lazyvim-logo-filled"} {...others} />);
}

export default Component;
