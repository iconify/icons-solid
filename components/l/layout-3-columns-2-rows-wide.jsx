import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/v/v6750ekhs.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="v6750ekhs"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:layout-3-columns-2-rows-wide"} {...others} />);
}

export default Component;
