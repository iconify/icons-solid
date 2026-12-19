import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/r/reczj1wac.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="reczj1wac"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:battery-2-minus"} {...others} />);
}

export default Component;
