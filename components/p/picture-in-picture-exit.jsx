import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/z/z9_751dzf.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="z9_751dzf"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:picture-in-picture-exit"} {...others} />);
}

export default Component;
