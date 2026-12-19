import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/s/sz1i0h5am.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="sz1i0h5am"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:drop-shadow-up-left"} {...others} />);
}

export default Component;
