import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/p/p0i69criu.css';

const viewBox = {"width":24,"height":24};
const content = `<path clip-rule="evenodd" class="p0i69criu"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"thesvg-color:yadisk"} {...others} />);
}

export default Component;
