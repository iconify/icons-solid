import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tt2sb6bju.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tt2sb6bju"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"cbi:levoit-vital-200s"} {...others} />);
}

export default Component;
