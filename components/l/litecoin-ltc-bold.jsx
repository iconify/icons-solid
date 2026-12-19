import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/ggbyl2bgf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="ggbyl2bgf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"fmicon:litecoin-ltc-bold"} {...others} />);
}

export default Component;
