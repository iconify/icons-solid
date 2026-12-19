import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/n/n6k9lj4ki.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="n6k9lj4ki"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:boolean-subtract"} {...others} />);
}

export default Component;
