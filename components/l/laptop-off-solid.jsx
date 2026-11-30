import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gccowk57n.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gccowk57n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"iconaut:laptop-off-solid"} {...others} />);
}

export default Component;
