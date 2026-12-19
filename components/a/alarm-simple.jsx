import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/d/d7z5v5b_v.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="d7z5v5b_v"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:alarm-simple"} {...others} />);
}

export default Component;
