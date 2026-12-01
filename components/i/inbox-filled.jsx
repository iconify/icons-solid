import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fg3jwxb5o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fg3jwxb5o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:inbox-filled"} {...others} />);
}

export default Component;
