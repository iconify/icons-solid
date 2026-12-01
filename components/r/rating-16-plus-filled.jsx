import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ic48ykrlc.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ic48ykrlc"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:rating-16-plus-filled"} {...others} />);
}

export default Component;
