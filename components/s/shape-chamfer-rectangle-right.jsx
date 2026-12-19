import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/ea9x8rbpa.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ea9x8rbpa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:shape-chamfer-rectangle-right"} {...others} />);
}

export default Component;
