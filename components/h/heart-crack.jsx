import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/x/xr7ocv-go.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="xr7ocv-go"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:heart-crack"} {...others} />);
}

export default Component;
