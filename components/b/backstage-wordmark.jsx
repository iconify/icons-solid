import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/nv17brgwq.css';
import '../../css/o/o2fjm0buf.css';
import '../../css/t/tgv8p_4dr.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="nv17brgwq"/><path class="o2fjm0buf"/><path class="tgv8p_4dr"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:backstage-wordmark"} {...others} />);
}

export default Component;
