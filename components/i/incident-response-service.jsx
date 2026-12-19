import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/f/fv2m6x30b.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="fv2m6x30b"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:incident-response-service"} {...others} />);
}

export default Component;
