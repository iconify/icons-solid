import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nbu5uzbdo.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="nbu5uzbdo"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:uikit-input-number"} {...others} />);
}

export default Component;
