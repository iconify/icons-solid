import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jf4zw8t1d.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="jf4zw8t1d"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:notebook-2"} {...others} />);
}

export default Component;
