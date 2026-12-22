import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/g/gvvl_acsn.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="gvvl_acsn"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"struq:chevrons-right"} {...others} />);
}

export default Component;
