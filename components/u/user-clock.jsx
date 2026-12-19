import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sfp-pd4ag.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sfp-pd4ag"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:user-clock"} {...others} />);
}

export default Component;
