import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/h/hbxbhvu4u.css';

const viewBox = {"width":32,"height":32};
const content = `<path class="hbxbhvu4u"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:a11y-project"} {...others} />);
}

export default Component;
