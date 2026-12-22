import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/m/m518f8g-c.css';
import '../../css/s/s2ym6w18u.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="m518f8g-c"/><path class="s2ym6w18u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:1337x"} {...others} />);
}

export default Component;
