import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b178aj2dq.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b178aj2dq"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:globe-stand-4"} {...others} />);
}

export default Component;
