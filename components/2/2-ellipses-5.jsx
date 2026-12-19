import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/swrl5ubkn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="swrl5ubkn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:2-ellipses-5"} {...others} />);
}

export default Component;
