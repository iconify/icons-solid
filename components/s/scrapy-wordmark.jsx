import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/au1qmcb9t.css';

const viewBox = {"width":128,"height":128};
const content = `<path class="au1qmcb9t"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"devicon:scrapy-wordmark"} {...others} />);
}

export default Component;
