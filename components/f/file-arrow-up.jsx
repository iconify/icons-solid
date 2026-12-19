import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/surf49bpa.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="surf49bpa"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:file-arrow-up"} {...others} />);
}

export default Component;
