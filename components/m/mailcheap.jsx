import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/i/ipp724bti.css';
import '../../css/d/dhhb48b2c.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="ipp724bti"/><path class="dhhb48b2c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:mailcheap"} {...others} />);
}

export default Component;
