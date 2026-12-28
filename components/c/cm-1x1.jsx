import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/g2cjzjola.css';
import '../../css/y/yazmefbnv.css';
import '../../css/y/yn0-6obbd.css';

const viewBox = {"width":512,"height":512};
const content = `<path class="g2cjzjola"/><path class="yazmefbnv"/><path class="yn0-6obbd"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"flag:cm-1x1"} {...others} />);
}

export default Component;
