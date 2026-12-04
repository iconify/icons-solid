import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/y/yu_2m13ko.css';

const viewBox = {"width":114,"height":40};
const content = `<path class="ungdsp5 yu_2m13ko"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:scandinavian-airlines"} {...others} />);
}

export default Component;
