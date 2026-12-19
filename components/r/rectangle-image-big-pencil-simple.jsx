import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/neapnwb9t.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="neapnwb9t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:rectangle-image-big-pencil-simple"} {...others} />);
}

export default Component;
