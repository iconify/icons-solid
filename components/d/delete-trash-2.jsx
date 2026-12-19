import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m472ki92w.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="m472ki92w"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:delete-trash-2"} {...others} />);
}

export default Component;
