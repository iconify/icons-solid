import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hplm-wbqz.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="hplm-wbqz"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon-plain:sonarqubecloud-wordmark"} {...others} />);
}

export default Component;
