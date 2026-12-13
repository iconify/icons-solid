import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yh1hirbaf.css';
import '../../css/y/yjdr6lb2r.css';
import '../../css/q/q475-2bxv.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="yh1hirbaf"/><path class="yjdr6lb2r"/><path class="q475-2bxv"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:statamic-wordmark"} {...others} />);
}

export default Component;
