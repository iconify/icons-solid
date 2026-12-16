import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/u/utw8hlbvw.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="utw8hlbvw"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"withicons:fire-extinguisher-gloss"} {...others} />);
}

export default Component;
