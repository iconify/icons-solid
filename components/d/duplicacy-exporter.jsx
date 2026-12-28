import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tyunv7bdc.css';
import '../../css/l/lzr3hgbsf.css';
import '../../css/q/q0poamb9n.css';
import '../../css/n/nio-e2vee.css';

const viewBox = {"width":512,"height":512};
const content = `<rect class="tyunv7bdc"/><path class="lzr3hgbsf"/><path class="q0poamb9n"/><path class="nio-e2vee"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"selfhst:duplicacy-exporter"} {...others} />);
}

export default Component;
