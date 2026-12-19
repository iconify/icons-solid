import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/l/lvadpr7gx.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="lvadpr7gx"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:sort-arrow-up-down-a-z"} {...others} />);
}

export default Component;
