import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/l1t82hbwd.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="l1t82hbwd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"tabler:square-corner-bottom-left"} {...others} />);
}

export default Component;
