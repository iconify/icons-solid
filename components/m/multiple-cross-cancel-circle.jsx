import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n2yzh5h5o.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n2yzh5h5o"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"pikaicons:multiple-cross-cancel-circle"} {...others} />);
}

export default Component;
