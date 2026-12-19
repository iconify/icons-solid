import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/k/kxh6s3bzo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="kxh6s3bzo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:airpod-case-open"} {...others} />);
}

export default Component;
