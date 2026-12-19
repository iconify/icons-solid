import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/c/c-k7j36ex.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="c-k7j36ex"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:alarm-simple-snooze"} {...others} />);
}

export default Component;
