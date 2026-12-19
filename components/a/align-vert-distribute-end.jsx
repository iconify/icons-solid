import { Icon } from '@iconify/css-solid';
import { splitProps } from 'solid-js';
import '../../css/t/tku1ztb-r.css';

const viewBox = {"width":24,"height":24};
const content = `<path class="tku1ztb-r"/>`;

/** @param props {{width?: string; height?: string;}} */
function Component(props) {
	const [local, others] = splitProps(props, ["width","height"]);

	return (<Icon width={local.width} height={local.height} viewBox={viewBox} content={content} fallback={"qingicon:align-vert-distribute-end"} {...others} />);
}

export default Component;
