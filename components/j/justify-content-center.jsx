import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/dsmiv3bfk.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="dsmiv3bfk"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:justify-content-center"} {...others} />);
}

export default Component;
