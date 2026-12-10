import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/zh_eqkg2c.css';
import '../../css/l/lib832b4t.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="zh_eqkg2c"/><path class="lib832b4t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:kiosk-satellite-light"} {...others} />);
}

export default Component;
