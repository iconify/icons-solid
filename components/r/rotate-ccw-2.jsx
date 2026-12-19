import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/e/e79pebcnv.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="e79pebcnv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:rotate-ccw-2"} {...others} />);
}

export default Component;
