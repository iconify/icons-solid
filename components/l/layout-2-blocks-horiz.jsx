import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/b/b0a_hv-nm.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="b0a_hv-nm"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:layout-2-blocks-horiz"} {...others} />);
}

export default Component;
