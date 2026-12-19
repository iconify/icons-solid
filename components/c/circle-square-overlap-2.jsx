import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/o/ot09ccfxx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ot09ccfxx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:circle-square-overlap-2"} {...others} />);
}

export default Component;
