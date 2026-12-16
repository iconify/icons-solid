import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z8m63yjul.css';
import '../../css/k/knl94t3wd.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="z8m63yjul"/><path class="knl94t3wd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:tv-tender-light"} {...others} />);
}

export default Component;
