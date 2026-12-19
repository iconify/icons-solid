import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/am6ra7bef.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="am6ra7bef"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:2-ellipses-4"} {...others} />);
}

export default Component;
