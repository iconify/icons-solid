import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b-fo_ebqf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b-fo_ebqf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"biskit:direction-left"} {...others} />);
}

export default Component;
