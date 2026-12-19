import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gj6fp1_sy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gj6fp1_sy"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:rewind-15s"} {...others} />);
}

export default Component;
