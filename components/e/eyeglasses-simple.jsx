import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gank-m6sw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gank-m6sw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:eyeglasses-simple"} {...others} />);
}

export default Component;
