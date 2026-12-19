import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d__7r-_cz.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d__7r-_cz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:layout-right-bar-4"} {...others} />);
}

export default Component;
