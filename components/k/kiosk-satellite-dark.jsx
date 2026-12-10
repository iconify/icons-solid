import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/de2ulzp7y.css';
import '../../css/h/h964whx4n.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="de2ulzp7y"/><path class="h964whx4n"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:kiosk-satellite-dark"} {...others} />);
}

export default Component;
