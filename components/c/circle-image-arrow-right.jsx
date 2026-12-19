import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/or9fidcjr.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="or9fidcjr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-image-arrow-right"} {...others} />);
}

export default Component;
