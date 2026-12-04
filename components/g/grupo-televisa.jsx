import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/a/a4svoxb-c.css';

const viewBox = {"width":728.713,"height":190.5};
const content = `<path class="a4svoxb-c"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:grupo-televisa"} {...others} />);
}

export default Component;
