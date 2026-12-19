import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sb7dunnmi.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sb7dunnmi"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:book-open-2-text"} {...others} />);
}

export default Component;
