import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/j/jry2i2kbb.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="jry2i2kbb"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:endoflife-date-light"} {...others} />);
}

export default Component;
