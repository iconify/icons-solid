import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b1fug4dhn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b1fug4dhn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:layout-right-bar-5"} {...others} />);
}

export default Component;
