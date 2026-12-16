import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/w/whr7qnb5f.css';
import '../../css/t/t11gdq5iw.css';
import '../../css/c/c8x18gbmy.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="whr7qnb5f wm-k"/><path class="t11gdq5iw wm-k"/><path class="c8x18gbmy wm-k"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons-bauhaus:heart-balloon"} {...others} />);
}

export default Component;
